// textNode.js
// Enhanced Text node with dynamic sizing and variable-based handles (VectorShift style)

import { useState, useEffect, useRef, useMemo, useLayoutEffect } from 'react';
import { Handle, Position } from 'reactflow';
import './nodeStyles.css';

/**
 * Extract valid JavaScript variable names from text wrapped in {{ }}
 * Valid JS variable names: start with letter, $, or _, followed by letters, numbers, $, or _
 */
const extractVariables = (text) => {
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const variables = [];
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    const varName = match[1];
    // Avoid duplicates
    if (!variables.includes(varName)) {
      variables.push(varName);
    }
  }
  
  return variables;
};

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  
  // Extract variables from current text
  const variables = useMemo(() => extractVariables(text), [text]);
  
  // Mark component as ready after mount
  useEffect(() => {
    setIsReady(true);
  }, []);

  // Auto-resize textarea
  useLayoutEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      textarea.style.height = 'auto';
      const newHeight = Math.min(Math.max(textarea.scrollHeight, 80), 300);
      textarea.style.height = `${newHeight}px`;
    }
  }, [text, isReady]);

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div className="pipeline-node pipeline-node--text" style={{ minWidth: '280px' }}>
      {/* Header */}
      <div className="pipeline-node__header">
        <span className="pipeline-node__icon">📝</span>
        <span className="pipeline-node__title">Text</span>
        {variables.length > 0 && (
          <span className="pipeline-node__badge">{variables.length} var{variables.length !== 1 ? 's' : ''}</span>
        )}
      </div>

      {/* Variable Handles Section - VectorShift Style */}
      {variables.length > 0 && (
        <div className="text-node__handles-section">
          {variables.map((variable, index) => (
            <div key={variable} className="text-node__handle-row">
              <Handle
                type="target"
                position={Position.Left}
                id={`${id}-${variable}`}
                className="text-node__handle"
              />
              <div className="text-node__handle-indicator" />
              <span className="text-node__handle-name">{variable}</span>
            </div>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="pipeline-node__content">
        <div className="node-field">
          <label className="node-field__label">Content</label>
          <textarea
            ref={textareaRef}
            className="node-field__textarea node-field__textarea--resizable"
            value={text}
            onChange={handleTextChange}
            placeholder="Enter text with {{variables}}..."
            style={{
              minHeight: '80px',
              resize: 'none',
              overflow: 'hidden',
            }}
          />
        </div>
        
        {/* Show detected variables as tags */}
        {variables.length > 0 && (
          <div className="node-field">
            <label className="node-field__label">Detected Variables</label>
            <div className="node-tags">
              {variables.map((v, i) => (
                <span key={i} className="node-tag node-tag--variable">
                  {`{{${v}}}`}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        className="text-node__output-handle"
      />
    </div>
  );
};
