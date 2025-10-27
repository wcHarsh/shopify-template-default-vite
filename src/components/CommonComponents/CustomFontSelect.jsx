import React, { useState, useEffect } from 'react';
import { Popover, Icon } from '@shopify/polaris';
import { ChevronDownIcon } from '@shopify/polaris-icons';
import fontLoader from '../../Utils/fontLoader';

const CustomFontSelect = ({ options, value, onChange, placeholder = "Select Font" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [visibleCount, setVisibleCount] = useState(20); // Show first 20 fonts initially
    const [isLoading, setIsLoading] = useState(false);

    // Filter options based on search
    const filteredOptions = options.filter(option =>
        option.label.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Get visible options based on pagination
    const visibleOptions = filteredOptions.slice(0, visibleCount);
    const hasMore = visibleCount < filteredOptions.length;

    const selectedOption = options.find(option => option.value === value);
    const selectedLabel = selectedOption ? selectedOption.label : placeholder;

    const handleToggle = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            setSearchQuery('');
            setVisibleCount(20); // Reset pagination when opening
        }
    };

    const handleOptionClick = (optionValue) => {
        onChange(optionValue);
        setIsOpen(false);
        setSearchQuery('');
        setVisibleCount(20);
    };

    const handleScroll = (e) => {
        const { scrollTop, scrollHeight, clientHeight } = e.target;

        // Load more when user scrolls to bottom
        if (scrollTop + clientHeight >= scrollHeight - 10 && hasMore && !isLoading) {
            setIsLoading(true);

            // Simulate loading delay
            setTimeout(() => {
                setVisibleCount(prev => Math.min(prev + 20, filteredOptions.length));
                setIsLoading(false);
            }, 100);
        }
    };

    // Reset pagination when search changes
    useEffect(() => {
        setVisibleCount(20);
    }, [searchQuery]);

    return (
        <div style={{ position: 'relative' }}>
            <Popover
                active={isOpen}
                activator={
                    <div
                        onClick={handleToggle}
                        style={{
                            width: '100%',
                            padding: '8px 12px',
                            border: '1px solid #8A8A8A',
                            borderRadius: '8px',
                            backgroundColor: '#ffffff',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontFamily: value ? fontLoader.getSafeFontFamily(value) : 'inherit',
                            fontSize: '14px',
                            minHeight: '36px',
                            outline: 'none'
                        }}
                    >
                        <span>{selectedLabel}</span>
                        <div>
                            <Icon source={ChevronDownIcon} tone="subdued" />
                        </div>
                    </div>
                }
                onClose={() => {
                    setIsOpen(false);
                    setSearchQuery('');
                    setVisibleCount(20);
                }}
                preferredPosition="below"
                preferredAlignment="left"
                autofocusTarget="first-node"
            >
                <div style={{
                    width: '300px',
                    maxHeight: '400px',
                    padding: '8px'
                }}>
                    {/* Search Input */}
                    <div style={{
                        marginBottom: '8px',
                        padding: '8px',
                        borderBottom: '1px solid #e1e3e5',
                        backgroundColor: '#f6f6f7',
                        borderRadius: '4px'
                    }}>
                        <input
                            type="text"
                            placeholder="Search fonts..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '6px 8px',
                                border: '1px solid #dce3e9',
                                borderRadius: '4px',
                                fontSize: '14px',
                                outline: 'none'
                            }}
                            autoFocus
                        />
                    </div>

                    {/* Font Options with Scroll */}
                    <div
                        style={{
                            maxHeight: '300px',
                            overflowY: 'auto'
                        }}
                        onScroll={handleScroll}
                    >
                        {visibleOptions.map((option, optionIndex) => (
                            <div
                                key={optionIndex}
                                onClick={() => handleOptionClick(option.value)}
                                style={{
                                    padding: '8px 12px',
                                    cursor: 'pointer',
                                    fontFamily: option.value ? fontLoader.getSafeFontFamily(option.value) : 'inherit',
                                    fontSize: '14px',
                                    backgroundColor: option.value === value ? '#f1f2f3' : 'transparent',
                                    borderBottom: '1px solid #f1f2f3',
                                    borderRadius: '4px',
                                    marginBottom: '2px'
                                }}
                            >
                                {option.label}
                            </div>
                        ))}

                        {/* Loading indicator */}
                        {isLoading && (
                            <div style={{
                                padding: '12px',
                                textAlign: 'center',
                                color: '#6d7175',
                                fontSize: '14px'
                            }}>
                                Loading more fonts...
                            </div>
                        )}

                        {/* Show count info */}
                        {!isLoading && visibleOptions.length > 0 && (
                            <div style={{
                                padding: '8px 12px',
                                textAlign: 'center',
                                color: '#6d7175',
                                fontSize: '12px',
                                borderTop: '1px solid #e1e3e5',
                                marginTop: '4px'
                            }}>
                                Showing {visibleOptions.length} of {filteredOptions.length} fonts
                                {hasMore && ' - Scroll for more'}
                            </div>
                        )}

                        {filteredOptions.length === 0 && (
                            <div style={{
                                padding: '12px',
                                textAlign: 'center',
                                color: '#6d7175',
                                fontSize: '14px'
                            }}>
                                No fonts found
                            </div>
                        )}
                    </div>
                </div>
            </Popover>
        </div>
    );
};

export default CustomFontSelect; 