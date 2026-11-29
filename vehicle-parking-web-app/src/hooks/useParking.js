import { useState, useEffect, useCallback } from 'react';
import parkingService from '../services/parkingService.js';
import { useAuth } from './useAuth.js';

/**
 * Custom hook for parking operations
 * Manages parking slots, bookings, and vehicles state
 */
export const useParking = () => {
  const { isAuthenticated } = useAuth();

  // State
  const [slots, setSlots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load parking slots
  const loadSlots = useCallback(async () => {
    if (!isAuthenticated) return;

    setLoading(true);
    setError(null);

    try {
      const data = await parkingService.getParkingSlots();
      setSlots(data);
    } catch (err) {
      setError(err.message || 'Failed to load parking slots');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Load booking history
  const loadBookings = useCallback(async () => {
    if (!isAuthenticated) return;

    setLoading(true);
    setError(null);

    try {
      const data = await parkingService.getBookingHistory();
      setBookings(data);
    } catch (err) {
      setError(err.message || 'Failed to load booking history');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Load vehicles
  const loadVehicles = useCallback(async () => {
    if (!isAuthenticated) return;

    setLoading(true);
    setError(null);

    try {
      const data = await parkingService.getVehicles();
      setVehicles(data);
    } catch (err) {
      setError(err.message || 'Failed to load vehicles');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Book a slot
  const bookSlot = useCallback(async (bookingData) => {
    setLoading(true);
    setError(null);

    try {
      const booking = await parkingService.bookSlot(bookingData);

      // Update slots (mark as occupied)
      setSlots(prevSlots =>
        prevSlots.map(slot =>
          slot.id === bookingData.slotId
            ? { ...slot, status: 'occupied' }
            : slot
        )
      );

      // Add to bookings
      setBookings(prevBookings => [booking, ...prevBookings]);

      return booking;
    } catch (err) {
      setError(err.message || 'Failed to book parking slot');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Cancel booking
  const cancelBooking = useCallback(async (bookingId) => {
    setLoading(true);
    setError(null);

    try {
      const result = await parkingService.cancelBooking(bookingId);

      // Update bookings
      setBookings(prevBookings =>
        prevBookings.map(booking =>
          booking.id === bookingId
            ? { ...booking, status: 'cancelled' }
            : booking
        )
      );

      return result;
    } catch (err) {
      setError(err.message || 'Failed to cancel booking');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Add vehicle
  const addVehicle = useCallback(async (vehicleData) => {
    setLoading(true);
    setError(null);

    try {
      const vehicle = await parkingService.addVehicle(vehicleData);
      setVehicles(prevVehicles => [...prevVehicles, vehicle]);
      return vehicle;
    } catch (err) {
      setError(err.message || 'Failed to add vehicle');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get available slots
  const getAvailableSlots = useCallback((vehicleType = null) => {
    return slots.filter(slot =>
      slot.status === 'available' &&
      (!vehicleType || slot.type === vehicleType)
    );
  }, [slots]);

  // Calculate fee
  const calculateFee = useCallback((hours, vehicleType) => {
    return parkingService.calculateParkingFee(hours, vehicleType);
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Load all data on mount
  useEffect(() => {
    const loadData = async () => {
      if (isAuthenticated) {
        await loadSlots();
        await loadBookings();
        await loadVehicles();
      }
    };

    loadData();
  }, [isAuthenticated, loadSlots, loadBookings, loadVehicles]);

  return {
    // Data
    slots,
    bookings,
    vehicles,

    // State
    loading,
    error,

    // Actions
    loadSlots,
    loadBookings,
    loadVehicles,
    bookSlot,
    cancelBooking,
    addVehicle,
    getAvailableSlots,
    calculateFee,
    clearError,

    // Computed
    availableSlotsCount: slots.filter(slot => slot.status === 'available').length,
    totalSlotsCount: slots.length,
    activeBookingsCount: bookings.filter(booking => booking.status === 'active').length,
  };
};

// Specialized hooks for specific data
export const useParkingSlots = () => {
  const { slots, loading, error, loadSlots, getAvailableSlots } = useParking();
  return { slots, loading, error, loadSlots, getAvailableSlots };
};

export const useBookings = () => {
  const { bookings, loading, error, loadBookings, cancelBooking } = useParking();
  return { bookings, loading, error, loadBookings, cancelBooking };
};

export const useVehicles = () => {
  const { vehicles, loading, error, loadVehicles, addVehicle } = useParking();
  return { vehicles, loading, error, loadVehicles, addVehicle };
};