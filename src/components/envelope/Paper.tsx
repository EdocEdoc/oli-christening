import React from 'react';
import './Envelope.css';

interface PaperProps {
  isZoomed: boolean;
  isLifted: boolean;
  children: React.ReactNode;
}

const Paper: React.FC<PaperProps> = ({ isZoomed, isLifted, children }) => {
  return (
    <div 
      className={`paper ${isLifted ? 'stage-2' : ''} ${isZoomed ? 'stage-4' : ''}`}
    >
      <div className="paper-content">
        {children}
      </div>
    </div>
  );
};

export default Paper;
