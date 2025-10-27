import React, { useState } from 'react'
import { WithContext as ReactTags, SEPARATORS } from "react-tag-input";
import { Text } from "@shopify/polaris";

export default function TagInput({ tags = [], setTags, label }) {
    // Ensure tags is always an array and has the correct structure
    const normalizedTags = Array.isArray(tags) ? tags : [];

    const handleDelete = (index) => {
        const newTags = normalizedTags.filter((_, i) => i !== index);
        setTags(newTags);
    };

    const onTagUpdate = (index, newTag) => {
        const updatedTags = [...normalizedTags];
        updatedTags.splice(index, 1, newTag);
        setTags(updatedTags);
    };

    const handleAddition = (tag) => {
        // Ensure the tag has the correct structure
        const newTag = {
            id: tag.id || Math.random().toString(36).substr(2, 9),
            text: tag.text || tag
        };
        setTags([...normalizedTags, newTag]);
    };

    const handleDrag = (tag, currPos, newPos) => {
        const newTags = normalizedTags.slice();
        newTags.splice(currPos, 1);
        newTags.splice(newPos, 0, tag);
        setTags(newTags);
    };

    const handleTagClick = (index) => {
        console.log("The tag at index " + index + " was clicked");
    };

    const onClearAll = () => {
        setTags([]);
    };

    return (
        <div>
            {label && (
                <div style={{ marginBottom: '4px' }}>
                    <Text variant="bodySm" fontWeight="medium" as="label">
                        {label}
                    </Text>
                </div>
            )}
            <div style={{
                minHeight: '40px'
            }}>
                <ReactTags
                    tags={normalizedTags}
                    inputFieldPosition="top"
                    handleDelete={handleDelete}
                    handleAddition={handleAddition}
                    handleDrag={handleDrag}
                    handleTagClick={handleTagClick}
                    onTagUpdate={onTagUpdate}
                    editable
                    clearAll
                    onClearAll={onClearAll}
                    maxTags={12}
                    allowAdditionFromPaste
                    placeholder="E.g., Polular searches"
                    classNames={{
                        tags: 'react-tags',
                        tagInput: 'react-tags__input',
                        tagInputField: 'react-tags__input-field',
                        selected: 'react-tags__selected',
                        tag: 'react-tags__tag',
                        remove: 'react-tags__remove',
                        suggestions: 'react-tags__suggestions',
                        activeSuggestion: 'react-tags__suggestion--active'
                    }}
                />
            </div>
        </div>
    )
}
