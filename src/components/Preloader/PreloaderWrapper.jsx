"use client";
import React, { useState } from "react";
// import Preloader from "./Preloader"; // DISABLED

const PreloaderWrapper = ({ children }) => {
  // Preloader disabled — children render directly
  return <>{children}</>;

  /* --- PRELOADER DISABLED (uncomment to re-enable) ---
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
  --- END PRELOADER --- */
};

export default PreloaderWrapper;
