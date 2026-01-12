import React, { useState } from 'react';
import Paper from './Paper';
import './Envelope.css';
import stampImg from '../../assets/oli-stamp.png';

const Envelope: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stage, setStage] = useState(0);

  const startSequence = () => {
    if (stage !== 0) return;

    // Stage 1: Open Flap
    setStage(1);

    // Stage 2: Lift Paper
    setTimeout(() => setStage(2), 800);

    // Stage 3: Drop Envelope
    setTimeout(() => setStage(3), 2200);

    // Stage 4: Zoom Content
    setTimeout(() => setStage(4), 3600);
  };

  const getStageClass = () => {
    if (stage === 0) return '';
    return `stage-${stage}`;
  };

  return (
    <div className={`envelope-scene ${getStageClass()}`} onClick={startSequence}>
      <div className="viewport">
        {/* 5. Back Square */}
        <div className="env-part back-square" />

        {/* 1. Paper Component (Pluggable Content) */}
        <Paper isLifted={stage >= 2} isZoomed={stage === 4}>
          {children}
        </Paper>

        {/* Front Parts (Z-index 20) */}
        <div className="env-part top-flap" />
        <img className="envelope-stamp" src={stampImg} alt="Envelope stamp" />
        <div className="env-part left-part" />
        <div className="env-part right-part" />
        <div className="env-part bottom-part" />

      </div>
    </div>
  );
};

export default Envelope;
