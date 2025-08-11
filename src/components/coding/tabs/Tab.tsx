import type { ReactNode } from 'react';

interface TabProps {
  name: string;
  isActive: boolean;
  onClick: () => void;
  onClose?: () => void;
  showClose?: boolean;
  children?: ReactNode;
}

export function Tab({ 
  name, 
  isActive, 
  onClick, 
  onClose, 
  showClose = true,
  children 
}: TabProps) {
  return (
    <div className={`tab ${isActive ? 'active' : ''}`}>
      <button 
        className="tab-label" 
        onClick={onClick}
        aria-label={`Switch to ${name}`}
      >
        {children || name}
      </button>
      
      {showClose && onClose && (
        <button 
          className="tab-close"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label={`Close ${name}`}
        >
          ×
        </button>
      )}
    </div>
  );
}