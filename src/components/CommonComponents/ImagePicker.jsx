import React, { useCallback, useEffect, useState, useRef } from 'react'
import {
    BlockStack,
    Box,
    Modal as PolarisModal,
    Text,
    TextField,
    InlineStack,
    Icon,
    DropZone,
    Spinner,
    SkeletonThumbnail
} from "@shopify/polaris";
import { SearchIcon, SortIcon, XIcon } from '@shopify/polaris-icons';
import { apiService } from '../../Utils/Constent';

export default function ImagePicker({ isOpen, setIsOpen, onImageSelect, shopDomain }) {
    const [images, setImages] = useState([])
    const [selectedImage, setSelectedImage] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [uploading, setUploading] = useState(false)
    const [loadingImages, setLoadingImages] = useState(false)
    const [imageLoadStates, setImageLoadStates] = useState({})
    const [loadingMore, setLoadingMore] = useState(false)
    const [hasNextPage, setHasNextPage] = useState(false)
    const [endCursor, setEndCursor] = useState(null)
    const scrollContainerRef = useRef(null)


    const fetchImages = useCallback(async (cursor = null, isLoadMore = false) => {


        if (isLoadMore) {
            setLoadingMore(true);
        } else {
            setLoadingImages(true);
        }

        try {

            const payload = {
                cursor: cursor || '',
                limit: 20
            };
            const response = await apiService.getImageList(payload);


            // const newImages = response?.message?.files || [];
            const newImages = (response?.message?.files || []).filter(
                file => file?.type === "IMAGE"
            );
            const pageInfo = response?.message?.pageInfo;



            if (isLoadMore) {
                // Append new images to existing ones
                setImages(prevImages => [...prevImages, ...newImages]);
            } else {
                // Replace images for initial load or search
                setImages(newImages);
            }

            // Update pagination state
            setHasNextPage(pageInfo?.hasNextPage || false);
            setEndCursor(pageInfo?.endCursor || null);

        } catch (error) {
            console.error('Error fetching images:', error);
        } finally {
            setLoadingImages(false);
            setLoadingMore(false);
        }
    }, []);

    const loadMoreImages = useCallback(async () => {
        if (hasNextPage && endCursor && !loadingMore && !loadingImages) {
            await fetchImages(endCursor, true);
        }
    }, [hasNextPage, endCursor, loadingMore, loadingImages, fetchImages]);

    const handleScroll = useCallback((e) => {
        const { scrollTop, scrollHeight, clientHeight } = e.target;
        const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

        // Load more when user scrolls to 80% of the container
        if (scrollPercentage > 0.8 && hasNextPage && !loadingMore) {
            loadMoreImages();
        }
    }, [hasNextPage, loadingMore, loadMoreImages]);

    useEffect(() => {

        if (isOpen) {

            fetchImages();
        }
    }, [isOpen, fetchImages])

    useEffect(() => {
        const scrollContainer = scrollContainerRef.current;
        if (scrollContainer) {
            scrollContainer.addEventListener('scroll', handleScroll);
            return () => {
                scrollContainer.removeEventListener('scroll', handleScroll);
            };
        }
    }, [handleScroll]);

    // Reset pagination when search query changes
    useEffect(() => {
        if (searchQuery !== '') {
            // For search, we'll reset and fetch again
            setImages([]);
            setHasNextPage(false);
            setEndCursor(null);
            fetchImages();
        }
    }, [searchQuery, fetchImages]);



    const handleImageSelect = (image) => {
        setSelectedImage(image)
    }

    const handleDone = () => {
        if (selectedImage && onImageSelect) {
            onImageSelect(selectedImage.url)
        }
        setIsOpen(false)
        setSelectedImage(null)
    }

    const handleCancel = () => {
        setIsOpen(false)
        setSelectedImage(null)
    }

    const handleImageLoad = (imageId) => {
        setImageLoadStates(prev => ({
            ...prev,
            [imageId]: 'loaded'
        }));
    }

    const handleImageError = (imageId) => {
        setImageLoadStates(prev => ({
            ...prev,
            [imageId]: 'error'
        }));
    }

    const filteredImages = images.filter(image => 
        image.url?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        image.id?.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const handleDropZoneDrop = useCallback(
        async (_dropFiles, acceptedFiles, _rejectedFiles) => {
            if (acceptedFiles.length === 0) return;

            setUploading(true);

            try {
                // Upload all files at once in a single request
                const formData = new FormData();

                // Add all files to the same 'files' key
                acceptedFiles.forEach((file, index) => {
                    formData.append('files', file);
                });

                formData.append('shopDomain', shopDomain);

                const uploadResponse = await apiService.imageUpload(formData);

                if (uploadResponse) {

                    let uploadedImages = uploadResponse?.message?.data || [];

                    // If files is empty, try other possible structures
                    if (uploadedImages.length === 0) {

                        // Try direct files array
                        if (Array.isArray(uploadResponse?.data)) {
                            uploadedImages = uploadResponse.data;
                        }

                        // Try files property directly
                        if (Array.isArray(uploadResponse?.data)) {
                            uploadedImages = uploadResponse.data;

                        }
                    }

                    // Add all uploaded images to the images array
                    const newImages = uploadedImages.map((uploadedImage, index) => {
                        const imageId = uploadedImage.id || `uploaded-${Date.now()}-${index}`;

                        setImageLoadStates(prev => ({
                            ...prev,
                            [imageId]: 'loaded'
                        }));

                        return {
                            id: imageId,
                            url: uploadedImage.url,
                            title: acceptedFiles[index]?.name || `uploaded-image-${index}`,
                            type: "IMAGE",
                            createdAt: new Date().toISOString()
                        };
                    });
                    setSearchQuery('');
                    setImages(prevImages => {
                        const updatedImages = [...newImages, ...prevImages];
                        return updatedImages;
                    });

                } else {
                    console.error('Image upload failed:', uploadResponse);
                }
            } catch (error) {
                console.error('Error uploading images:', error);
            } finally {
                setUploading(false);
            }
        },
        [shopDomain],
    );

    const renderImageThumbnail = (image, index) => {
        const imageId = image?.id || index;
        const isLoading = imageLoadStates[imageId] === 'loading' || imageLoadStates[imageId] === undefined;
        const hasError = imageLoadStates[imageId] === 'error';
        const isLoaded = imageLoadStates[imageId] === 'loaded';

        return (
            <div 
                key={imageId}
                style={{
                    position: 'relative',
                    cursor: 'pointer',
                    border: selectedImage?.id === image.id ? '1px solid #008060' : '1px solid #dce3e9',
                    borderRadius: '8px',
                    padding: '4px',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '120px',
                    backgroundColor: '#f6f6f7'
                }}
                onClick={() => handleImageSelect(image)}
            >
                {/* Radio Selection Indicator */}
                <div style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    border: '2px solid white',
                    backgroundColor: selectedImage?.id === image?.id ? '#000' : 'transparent',
                    zIndex: 2
                }} />

                {/* Loading State */}
                {isLoading && (
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        zIndex: 1
                    }}>
                        <Spinner size="small" />
                    </div>
                )}

                {/* Error State */}
                {hasError && (
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center',
                        zIndex: 1
                    }}>
                        <Text variant="bodySm" tone="critical">
                            Failed to load
                        </Text>
                    </div>
                )}

                {/* Image */}
                {!hasError && (
                    <img
                        src={image?.url}
                        alt={image?.id || `Image ${index + 1}`}
                        style={{
                            width: '100%',
                            height: '110px',
                            objectFit: 'cover',
                            borderRadius: '4px',
                            opacity: isLoading ? 0 : 1,
                            transition: 'opacity 0.3s ease'
                        }}
                        onLoad={() => handleImageLoad(imageId)}
                        onError={() => handleImageError(imageId)}
                    />
                )}

                {/* Skeleton while loading */}
                {isLoading && (
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 0
                    }}>
                        <SkeletonThumbnail size="large" />
                    </div>
                )}
            </div>
        );
    };

    return (
        <PolarisModal
            open={isOpen}
            size='large'
            onClose={handleCancel}
            title="Select image"
            primaryAction={{
                content: "Done",
                onAction: handleDone,
                disabled: !selectedImage
            }}
            secondaryActions={[
                {
                    content: "Cancel",
                    onAction: handleCancel
                }
            ]}
        >
            <Box padding="400">
                <BlockStack gap="400">
                    {/* Search Bar */}
                    <InlineStack align="space-between">
                        <div style={{ flex: 1 }}>
                            <TextField
                                placeholder="Search"
                                value={searchQuery}
                                onChange={setSearchQuery}
                                prefix={<Icon source={SearchIcon} />}
                            />
                        </div>
                    </InlineStack>

                    {/* Upload Area */}
                    <Box padding="400" background="bg-surface-secondary" borderRadius="200">
                        <BlockStack gap="200" align="center">
                            <DropZone onDrop={handleDropZoneDrop} accept="image/*" disabled={uploading}>
                                {uploading ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                                        <Spinner size="small" />
                                        <Text variant="bodySm" tone="subdued">
                                            Uploading images...
                                        </Text>
                                    </div>
                                ) : (
                                    <DropZone.FileUpload actionHint="Upload image" />
                                )}
                            </DropZone>
                            <Text as="span" variant="bodySm" tone="subdued">
                                Recommended size: 500x290 px
                            </Text>
                        </BlockStack>
                    </Box>

                    {/* Image Grid */}
                    <Box 
                        ref={scrollContainerRef}
                        style={{ 
                            maxHeight: '400px', 
                            overflowY: 'auto',
                            border: '1px solid #dce3e9',
                            borderRadius: '8px',
                            padding: '16px 16px 30px 16px'
                        }}
                    >
                        {/* Loading State for Initial Load */}
                        {loadingImages ? (
                            <div style={{
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                                gap: '20px'
                            }}>
                                {[...Array(6)].map((_, index) => (
                                    <div key={index} style={{
                                        position: 'relative',
                                        border: '1px solid #dce3e9',
                                        borderRadius: '8px',
                                        padding: '4px',
                                        minHeight: '120px',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center'
                                    }}>
                                        <SkeletonThumbnail size="large" />
                                    </div>
                                ))}
                            </div>
                        ) : (
                                <>
                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                                        gap: '20px'
                                    }}>
                                        {filteredImages.map((image, index) => renderImageThumbnail(image, index))}
                                    </div>

                                    {/* Load More Indicator */}
                                    {loadingMore && (
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            padding: '20px',
                                            marginTop: '20px'
                                        }}>
                                            <Spinner size="small" />
                                            <Text variant="bodySm" tone="subdued" style={{ marginLeft: '10px' }}>
                                                Loading more images...
                                            </Text>
                                        </div>
                                    )}

                                    {/* End of results */}
                                    {!hasNextPage && filteredImages.length > 0 && !loadingMore && (
                                        <div style={{
                                            textAlign: 'center',
                                            padding: '20px',
                                            marginTop: '20px'
                                        }}>
                                            <Text variant="bodySm" tone="subdued">
                                                No more images to load
                                            </Text>
                                        </div>
                                    )}
                                </>
                        )}

                        {!loadingImages && filteredImages.length === 0 && (
                            <Box padding="400" align="center">
                                <Text as="span" variant="bodyMd" tone="subdued">
                                    {searchQuery ? 'No images found matching your search' : 'No images available'}
                                </Text>
                            </Box>
                        )}
                    </Box>
                </BlockStack>
            </Box>
        </PolarisModal>
    )
}

