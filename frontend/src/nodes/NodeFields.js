// NodeFields.js
// Reusable form field components for pipeline nodes

import { useState, useCallback } from 'react';

/**
 * TextField - A styled text input field
 */
export const TextField = ({ 
  label, 
  value, 
  onChange, 
  placeholder = '', 
  type = 'text' 
}) => {
  return (
    <div className="node-field">
      {label && <label className="node-field__label">{label}</label>}
      <input
        type={type}
        className="node-field__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
};

/**
 * TextArea - A styled textarea for multi-line input
 */
export const TextArea = ({ 
  label, 
  value, 
  onChange, 
  placeholder = '',
  rows = 3 
}) => {
  return (
    <div className="node-field">
      {label && <label className="node-field__label">{label}</label>}
      <textarea
        className="node-field__textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
      />
    </div>
  );
};

/**
 * SelectField - A styled dropdown select
 */
export const SelectField = ({ 
  label, 
  value, 
  onChange, 
  options = [] 
}) => {
  return (
    <div className="node-field">
      {label && <label className="node-field__label">{label}</label>}
      <select
        className="node-field__select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

/**
 * NumberField - A styled number input with optional min/max
 */
export const NumberField = ({ 
  label, 
  value, 
  onChange, 
  min, 
  max, 
  step = 1,
  placeholder = '' 
}) => {
  return (
    <div className="node-field">
      {label && <label className="node-field__label">{label}</label>}
      <input
        type="number"
        className="node-field__input"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
      />
    </div>
  );
};

/**
 * SliderField - A range slider with value display
 */
export const SliderField = ({ 
  label, 
  value, 
  onChange, 
  min = 0, 
  max = 100, 
  step = 1,
  unit = '' 
}) => {
  return (
    <div className="node-field">
      {label && <label className="node-field__label">{label}</label>}
      <div className="node-row">
        <input
          type="range"
          className="node-field__range"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          min={min}
          max={max}
          step={step}
        />
        <span className="node-field__range-value">
          {value}{unit}
        </span>
      </div>
    </div>
  );
};

/**
 * CheckboxField - A styled checkbox
 */
export const CheckboxField = ({ 
  label, 
  checked, 
  onChange 
}) => {
  return (
    <div className="node-field">
      <label className="node-field__checkbox-wrapper">
        <input
          type="checkbox"
          className="node-field__checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="node-field__label" style={{ margin: 0 }}>{label}</span>
      </label>
    </div>
  );
};

/**
 * DisplayField - A read-only display field
 */
export const DisplayField = ({ 
  label, 
  value 
}) => {
  return (
    <div className="node-field">
      {label && <label className="node-field__label">{label}</label>}
      <div className="node-field__display">{value}</div>
    </div>
  );
};

/**
 * TagsField - Display a list of tags
 */
export const TagsField = ({ 
  label, 
  tags = [] 
}) => {
  return (
    <div className="node-field">
      {label && <label className="node-field__label">{label}</label>}
      <div className="node-tags">
        {tags.map((tag, i) => (
          <span key={i} className="node-tag">{tag}</span>
        ))}
      </div>
    </div>
  );
};

/**
 * Divider - A horizontal divider
 */
export const Divider = () => <div className="node-divider" />;

/**
 * useNodeState - Hook for managing node field state with updates
 * Makes it easy to create stateful fields that can also sync to node data
 */
export const useNodeState = (initialValue, onUpdate) => {
  const [value, setValue] = useState(initialValue);
  
  const handleChange = useCallback((newValue) => {
    setValue(newValue);
    if (onUpdate) onUpdate(newValue);
  }, [onUpdate]);
  
  return [value, handleChange];
};

