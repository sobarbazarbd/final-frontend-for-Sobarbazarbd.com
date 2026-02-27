"use client";

import { createContext, useContext, useState, useEffect } from "react";

const GeolocationContext = createContext(null);

export const GeolocationProvider = ({ children }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState("idle"); // idle | requesting | granted | denied | error

  useEffect(() => {
    try {
      const cached = localStorage.getItem("user_location");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.lat && parsed?.lng) {
          setUserLocation(parsed);
          setLocationStatus("granted");
        }
      }
    } catch {}
  }, []);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("error");
      return;
    }
    setLocationStatus("requesting");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLocation(loc);
        setLocationStatus("granted");
        try {
          localStorage.setItem("user_location", JSON.stringify(loc));
        } catch {}
      },
      () => {
        setLocationStatus("denied");
      },
      { timeout: 10000 }
    );
  };

  const clearLocation = () => {
    setUserLocation(null);
    setLocationStatus("idle");
    try {
      localStorage.removeItem("user_location");
    } catch {}
  };

  return (
    <GeolocationContext.Provider
      value={{ userLocation, locationStatus, requestLocation, clearLocation }}
    >
      {children}
    </GeolocationContext.Provider>
  );
};

export const useGeolocation = () => {
  const context = useContext(GeolocationContext);
  if (!context)
    throw new Error("useGeolocation must be used within GeolocationProvider");
  return context;
};
