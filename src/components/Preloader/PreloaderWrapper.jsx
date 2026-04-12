"use client";
import React, { useState, useEffect } from "react";
import Preloader from "./Preloader";

const PreloaderWrapper = ({ children }) => {
  const [preloaderComplete, setPreloaderComplete] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("sobarbazar_preloader_shown")) {
      setPreloaderComplete(true);
    }
  }, []);

  return (
    <>
      {!preloaderComplete && (
        <Preloader onComplete={() => setPreloaderComplete(true)} />
      )}
      <div style={{ display: preloaderComplete ? "block" : "none" }}>
        {children}
      </div>
    </>
  );
};

export default PreloaderWrapper;
