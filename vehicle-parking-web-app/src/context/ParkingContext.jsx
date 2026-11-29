/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";
import { useParking } from "../hooks/useParking";

const ParkingContext = createContext(null);

export const ParkingProvider = ({ children }) => {
  const parkingData = useParking();

  return (
    <ParkingContext.Provider value={parkingData}>
      {children}
    </ParkingContext.Provider>
  );
};

export const useParkingContext = () => {
  const context = useContext(ParkingContext);
  if (!context) {
    throw new Error("useParkingContext must be used within a ParkingProvider");
  }
  return context;
};
