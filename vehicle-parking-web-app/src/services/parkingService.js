/**
 * Parking Service
 * Handles all parking-related API calls
 */
class ParkingService {
  /**
   * Get all parking slots
   * @returns {Promise<Array>} List of parking slots
   */
  async getParkingSlots() {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.get(API_ENDPOINTS.PARKING.SLOTS);
    // return response.data;

    // Mock data for development
    return [
      { id: 1, slotNumber: 'A01', status: 'available', type: 'car' },
      { id: 2, slotNumber: 'A02', status: 'occupied', type: 'car' },
      { id: 3, slotNumber: 'A03', status: 'available', type: 'bike' },
      { id: 4, slotNumber: 'A04', status: 'maintenance', type: 'car' },
      { id: 5, slotNumber: 'B01', status: 'available', type: 'car' },
      { id: 6, slotNumber: 'B02', status: 'occupied', type: 'bike' },
    ];
  }

  /**
   * Book a parking slot
   * @param {Object} bookingData - Booking information
   * @returns {Promise<Object>} Booking confirmation
   */
  async bookSlot(bookingData) {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.post(API_ENDPOINTS.PARKING.BOOK_SLOT, bookingData);
    // return response.data;

    // Mock response for development
    return {
      id: Date.now(),
      slotId: bookingData.slotId,
      vehicleId: bookingData.vehicleId,
      startTime: new Date().toISOString(),
      endTime: bookingData.endTime,
      status: 'confirmed',
      totalAmount: this.calculateParkingFee(bookingData.hours),
    };
  }

  /**
   * Cancel a booking
   * @param {number} bookingId - Booking ID to cancel
   * @returns {Promise<Object>} Cancellation confirmation
   */
  async cancelBooking(bookingId) {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.delete(`${API_ENDPOINTS.PARKING.CANCEL_BOOKING}/${bookingId}`);
    // return response.data;

    // Mock response for development
    return {
      id: bookingId,
      status: 'cancelled',
      refundAmount: 0, // No refund for simplicity
    };
  }

  /**
   * Get booking history for current user
   * @returns {Promise<Array>} List of bookings
   */
  async getBookingHistory() {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.get(API_ENDPOINTS.PARKING.BOOKING_HISTORY);
    // return response.data;

    // Mock data for development
    return [
      {
        id: 1,
        slotNumber: 'A01',
        vehicleNumber: 'KA01AB1234',
        startTime: '2024-01-15T10:00:00Z',
        endTime: '2024-01-15T14:00:00Z',
        status: 'completed',
        amount: 200,
      },
      {
        id: 2,
        slotNumber: 'B02',
        vehicleNumber: 'KA02CD5678',
        startTime: '2024-01-16T09:00:00Z',
        endTime: '2024-01-16T17:00:00Z',
        status: 'completed',
        amount: 400,
      },
    ];
  }

  /**
   * Get user's vehicles
   * @returns {Promise<Array>} List of vehicles
   */
  async getVehicles() {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.get(API_ENDPOINTS.PARKING.VEHICLES);
    // return response.data;

    // Mock data for development
    return [
      { id: 1, number: 'KA01AB1234', type: 'car', model: 'Toyota Camry' },
      { id: 2, number: 'KA02CD5678', type: 'bike', model: 'Honda Activa' },
    ];
  }

  /**
   * Add a new vehicle
   * @param {Object} vehicleData - Vehicle information
   * @returns {Promise<Object>} Created vehicle
   */
  async addVehicle(vehicleData) {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.post(API_ENDPOINTS.PARKING.VEHICLES, vehicleData);
    // return response.data;

    // Mock response for development
    return {
      id: Date.now(),
      ...vehicleData,
      createdAt: new Date().toISOString(),
    };
  }

  /**
   * Calculate parking fee
   * @param {number} hours - Number of hours
   * @param {string} vehicleType - Type of vehicle (car, bike, truck)
   * @returns {number} Total fee
   */
  calculateParkingFee(hours, vehicleType = 'car') {
    const rates = {
      car: 50,
      bike: 20,
      truck: 100,
    };

    const rate = rates[vehicleType] || rates.car;
    return Math.max(1, hours) * rate; // Minimum 1 hour
  }

  /**
   * Get available slots
   * @param {string} vehicleType - Filter by vehicle type
   * @returns {Promise<Array>} List of available slots
   */
  async getAvailableSlots(vehicleType = null) {
    const slots = await this.getParkingSlots();
    return slots.filter(slot =>
      slot.status === 'available' &&
      (!vehicleType || slot.type === vehicleType)
    );
  }
}

export default new ParkingService();

// Export utility function for backward compatibility
export const calculateParkingFee = (hours, vehicleType) => {
  const service = new ParkingService();
  return service.calculateParkingFee(hours, vehicleType);
};