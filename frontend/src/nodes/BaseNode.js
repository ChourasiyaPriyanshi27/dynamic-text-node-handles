// BaseNode.js
// Core abstraction for creating pipeline nodes with minimal boilerplate

import { Handle, Position } from 'reactflow';
import './nodeStyles.css';

/**
 * BaseNode - A reusable wrapper component for all pipeline nodes
 * 
 * @param {string} id - Node ID from ReactFlow
 * @param {string} title - Display title for the node header
 * @param {string} icon - Emoji or icon character for the header
 * @param {string} variant - Color variant (input, output, llm, text, transform, logic, data, api)
 * @param {string} badge - Optional badge text in header
 * @param {Array} inputs - Array of input handle configs { id, label, position }
 * @param {Array} outputs - Array of output handle configs { id, label, position }
 * @param {React.ReactNode} children - Content to render inside the node
 */
export const BaseNode = ({ 
  id, 
  title, 
  icon, 
  variant = '', 
  badge,
  inputs = [], 
  outputs = [], 
  children 
}) => {
  const variantClass = variant ? `pipeline-node--${variant}` : '';

  return (
    <div className={`pipeline-node ${variantClass}`}>
      {/* Input Handles */}
      {inputs.map((input, index) => {
        const totalInputs = inputs.length;
        const topPosition = totalInputs === 1 
          ? 50 
          : ((index + 1) / (totalInputs + 1)) * 100;
        
        return (
          <Handle
            key={input.id}
            type="target"
            position={Position.Left}
            id={`${id}-${input.id}`}
            style={{ top: `${input.position ?? topPosition}%` }}
          />
        );
      })}

      {/* Header */}
      <div className="pipeline-node__header">
        {icon && <span className="pipeline-node__icon">{icon}</span>}
        <span className="pipeline-node__title">{title}</span>
        {badge && <span className="pipeline-node__badge">{badge}</span>}
      </div>

      {/* Content */}
      <div className="pipeline-node__content">
        {children}
      </div>

      {/* Output Handles */}
      {outputs.map((output, index) => {
        const totalOutputs = outputs.length;
        const topPosition = totalOutputs === 1 
          ? 50 
          : ((index + 1) / (totalOutputs + 1)) * 100;
        
        return (
          <Handle
            key={output.id}
            type="source"
            position={Position.Right}
            id={`${id}-${output.id}`}
            style={{ top: `${output.position ?? topPosition}%` }}
          />
        );
      })}
    </div>
  );
};

export default BaseNode;

