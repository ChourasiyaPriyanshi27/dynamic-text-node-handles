// createNode.js
// Factory function for creating nodes from configuration

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { 
  TextField, 
  TextArea, 
  SelectField, 
  NumberField, 
  SliderField, 
  CheckboxField,
  DisplayField,
  TagsField,
  Divider 
} from './NodeFields';

/**
 * createNode - Factory function to create a node component from configuration
 * 
 * @param {Object} config - Node configuration
 * @param {string} config.type - Unique node type identifier
 * @param {string} config.title - Display title
 * @param {string} config.icon - Emoji/icon for header
 * @param {string} config.variant - Color variant
 * @param {string} config.badge - Optional badge text
 * @param {Array} config.inputs - Input handle definitions
 * @param {Array} config.outputs - Output handle definitions
 * @param {Array} config.fields - Field definitions for the content area
 * @param {Function} config.render - Optional custom render function for content
 * 
 * @returns {React.Component} A configured node component
 * 
 * FIELD TYPES:
 * - { type: 'text', key: 'name', label: 'Name', default: '', placeholder: '' }
 * - { type: 'textarea', key: 'prompt', label: 'Prompt', default: '', rows: 3 }
 * - { type: 'select', key: 'model', label: 'Model', default: 'gpt-4', options: [{value, label}] }
 * - { type: 'number', key: 'count', label: 'Count', default: 0, min: 0, max: 100, step: 1 }
 * - { type: 'slider', key: 'temp', label: 'Temperature', default: 0.7, min: 0, max: 2, step: 0.1, unit: '' }
 * - { type: 'checkbox', key: 'enabled', label: 'Enable', default: false }
 * - { type: 'display', label: 'Info', value: 'Static text' }
 * - { type: 'tags', label: 'Tags', tags: ['tag1', 'tag2'] }
 * - { type: 'divider' }
 * - { type: 'custom', render: (state, setState) => JSX }
 */
export const createNode = (config) => {
  const {
    type,
    title,
    icon,
    variant = '',
    badge,
    inputs = [],
    outputs = [],
    fields = [],
    render,
  } = config;

  // Return the node component
  const NodeComponent = ({ id, data }) => {
    // Initialize state from field defaults
    const initialState = {};
    fields.forEach(field => {
      if (field.key) {
        initialState[field.key] = data?.[field.key] ?? field.default ?? '';
      }
    });

    const [state, setStateRaw] = useState(initialState);

    // Helper to update a single field
    const updateField = (key, value) => {
      setStateRaw(prev => ({ ...prev, [key]: value }));
    };

    // Render fields based on configuration
    const renderFields = () => {
      return fields.map((field, index) => {
        const key = field.key || `field-${index}`;
        
        switch (field.type) {
          case 'text':
            return (
              <TextField
                key={key}
                label={field.label}
                value={state[field.key] ?? ''}
                onChange={(val) => updateField(field.key, val)}
                placeholder={field.placeholder}
              />
            );
          
          case 'textarea':
            return (
              <TextArea
                key={key}
                label={field.label}
                value={state[field.key] ?? ''}
                onChange={(val) => updateField(field.key, val)}
                placeholder={field.placeholder}
                rows={field.rows}
              />
            );
          
          case 'select':
            return (
              <SelectField
                key={key}
                label={field.label}
                value={state[field.key] ?? ''}
                onChange={(val) => updateField(field.key, val)}
                options={field.options}
              />
            );
          
          case 'number':
            return (
              <NumberField
                key={key}
                label={field.label}
                value={state[field.key] ?? 0}
                onChange={(val) => updateField(field.key, val)}
                min={field.min}
                max={field.max}
                step={field.step}
                placeholder={field.placeholder}
              />
            );
          
          case 'slider':
            return (
              <SliderField
                key={key}
                label={field.label}
                value={state[field.key] ?? field.min ?? 0}
                onChange={(val) => updateField(field.key, val)}
                min={field.min}
                max={field.max}
                step={field.step}
                unit={field.unit}
              />
            );
          
          case 'checkbox':
            return (
              <CheckboxField
                key={key}
                label={field.label}
                checked={state[field.key] ?? false}
                onChange={(val) => updateField(field.key, val)}
              />
            );
          
          case 'display':
            return (
              <DisplayField
                key={key}
                label={field.label}
                value={field.value}
              />
            );
          
          case 'tags':
            return (
              <TagsField
                key={key}
                label={field.label}
                tags={field.tags}
              />
            );
          
          case 'divider':
            return <Divider key={key} />;
          
          case 'custom':
            return field.render ? (
              <div key={key}>{field.render(state, updateField, { id, data })}</div>
            ) : null;
          
          default:
            return null;
        }
      });
    };

    return (
      <BaseNode
        id={id}
        title={title}
        icon={icon}
        variant={variant}
        badge={badge}
        inputs={inputs}
        outputs={outputs}
      >
        {render ? render({ id, data, state, updateField }) : renderFields()}
      </BaseNode>
    );
  };

  // Store metadata on the component for registry purposes
  NodeComponent.nodeType = type;
  NodeComponent.displayName = `${type}Node`;

  return NodeComponent;
};

export default createNode;

