// toolbar.js
// Displays the node palette with categorized draggable nodes

import { DraggableNode } from './draggableNode';
import { nodeRegistry, getAllCategories } from './nodes';

// Category display configuration
const categoryConfig = {
  io: { label: 'I/O', color: '#10b981' },
  ai: { label: 'AI', color: '#8b5cf6' },
  data: { label: 'Data', color: '#0ea5e9' },
  transform: { label: 'Transform', color: '#f59e0b' },
  logic: { label: 'Logic', color: '#ec4899' },
  utility: { label: 'Utility', color: '#6366f1' },
};

export const PipelineToolbar = () => {
    const categories = getAllCategories();

    return (
        <div style={{ 
            padding: '16px 20px',
            background: 'linear-gradient(180deg, #0f1419 0%, #1a1d24 100%)',
            borderBottom: '1px solid #2d3748'
        }}>
            {/* Category-based layout */}
            <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '24px',
                alignItems: 'flex-start'
            }}>
                {categories.map(category => {
                    const config = categoryConfig[category] || { label: category, color: '#6366f1' };
                    const nodesInCategory = nodeRegistry.filter(n => n.category === category);
                    
                    return (
                        <div key={category} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {/* Category label */}
                            <span style={{ 
                                fontSize: '10px', 
                                textTransform: 'uppercase', 
                                letterSpacing: '0.1em',
                                color: config.color,
                                fontWeight: 600,
                                fontFamily: "'JetBrains Mono', monospace"
                            }}>
                                {config.label}
                            </span>
                            
                            {/* Nodes in category */}
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {nodesInCategory.map(node => (
                                    <DraggableNode 
                                        key={node.type}
                                        type={node.type} 
                                        label={node.label}
                                        icon={node.icon}
                                    />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
