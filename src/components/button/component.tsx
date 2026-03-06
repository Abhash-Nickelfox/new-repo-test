'use client';

import { useState } from 'react';

export default function Button() {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseOver = () => {
    setIsHovered(true);
  };

  const handleMouseOut = () => {
    setIsHovered(false);
  };

  return (
    <button
      className={`py-2 px-4 bg-blue-500 text-white rounded-lg 
        ${isHovered ? 'bg-blue-700' : 'bg-blue-500'}`}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseOut}
    >
      Click me
    </button>
  );
}
