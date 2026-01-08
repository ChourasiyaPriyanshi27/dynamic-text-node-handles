// draggableNode.js
// Enhanced draggable node component for the toolbar

export const DraggableNode = ({ type, label, icon }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        style={{ 
          cursor: 'grab', 
          minWidth: '80px', 
          height: '56px',
          display: 'flex', 
          alignItems: 'center', 
          borderRadius: '10px',
          backgroundColor: '#1C2536',
          border: '1px solid #2d3748',
          justifyContent: 'center', 
          flexDirection: 'column',
          gap: '4px',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#252d3d';
          e.currentTarget.style.borderColor = '#4a5568';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1C2536';
          e.currentTarget.style.borderColor = '#2d3748';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
        draggable
      >
          {icon && (
            <span style={{ fontSize: '16px' }}>{icon}</span>
          )}
          <span style={{ 
            color: '#e2e8f0', 
            fontSize: '11px',
            fontWeight: 500,
            fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
            letterSpacing: '0.02em'
          }}>
            {label}
          </span>
      </div>
    );
  };
