import React from 'react';
import { FaBookOpen } from 'react-icons/fa6';

const Loading = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-cream">
      <div className="relative">
        <div className="animate-spin rounded-full h-20 w-20 border-4 border-primary/20 border-t-primary border-solid" />
        <span className="absolute inset-0 grid place-items-center text-primary">
          <FaBookOpen className="size-7 animate-pulse" />
        </span>
      </div>
      <p className="mt-4 font-heading text-secondary font-semibold tracking-wide">ReadVerse</p>
    </div>
  );
};

export default Loading;
