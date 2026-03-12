"use client";
import React, { useState } from "react";
import Preloader from "./Preloader";

const PreloaderWrapper = ({ children }) => {
  const [preloaderComplete, setPreloaderComplete] = useState(false);

  return (
    <>
      {!preloaderComplete && (
        <Preloader onComplete={() => setPreloaderComplete(true)} />
      )}
      <div style={{ display: preloaderComplete ? 'block' : 'none' }}>
        {children}
      </div>
    </>
  );
};

export default PreloaderWrapper;
