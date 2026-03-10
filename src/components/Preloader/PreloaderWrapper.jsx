"use client";
import React from "react";

const PreloaderWrapper = ({ children }) => {
  // Keep children always visible to avoid any full-page blank state.
  return <>{children}</>;
};

export default PreloaderWrapper;
