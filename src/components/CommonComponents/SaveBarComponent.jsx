import React, { useId } from 'react';
import { SaveBar } from "@shopify/app-bridge-react";

const SaveBarComponent = ({ isDirty, onDiscard, onSave, loading, onDisabled, onBack, deleteMode = false }) => {
    const id = useId()

    return (
        <SaveBar key={id} id={id} open={isDirty} discardConfirmation=''>
            <button variant="primary" disabled={onDisabled} onClick={onSave} loading={loading ? "" : null}>
                {deleteMode ? "Delete" : "Save"}
            </button>
            <button onClick={loading ? null : onDiscard}>
                {deleteMode ? "Cancel" : "Discard"}
            </button>
        </SaveBar>
    );
};

export default SaveBarComponent;

export const leaveConfirmation = async () => {
    await window.shopify.saveBar?.leaveConfirmation();
}

// leaveConfirmation()