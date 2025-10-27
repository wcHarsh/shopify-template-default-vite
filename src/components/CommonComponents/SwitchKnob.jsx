import React, { useId } from 'react';

const SwitchKnob = ({ ariaLabel, selected, onClick, disabled }) => {
    const id = useId();
    return (
        <button
            id={`${ariaLabel}_${id}`}
            className={`SwitchKnob_track ${selected ? 'SwitchKnob_track_on' : ''} ${disabled ? 'SwitchKnob_track_disabled' : ''}`}
            aria-label={ariaLabel}
            role="switch"
            type="button"
            aria-checked={selected}
            onClick={!disabled ? onClick : undefined}
            disabled={disabled}
        >
            <div className={`SwitchKnob_knob ${selected ? 'SwitchKnob_knob_on' : ''} ${disabled ? 'SwitchKnob_knob_disabled' : ''}`} />
        </button>
    );
};

export default SwitchKnob;
