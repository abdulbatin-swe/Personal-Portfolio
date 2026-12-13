import React from 'react';

interface ZoneTransitionProps {
  direction: 'white-to-black' | 'black-to-white';
}

export const ZoneTransition: React.FC<ZoneTransitionProps> = ({ direction }) => {
  return (
    <div
      className={`zone-transition zone-transition--${direction}`}
      aria-hidden="true"
    >
      <div className="zone-transition__glow zone-transition__glow--primary" />
      <div className="zone-transition__glow zone-transition__glow--secondary" />
    </div>
  );
};
