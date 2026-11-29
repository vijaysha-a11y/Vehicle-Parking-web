import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParkingContext } from "../context/ParkingContext";
import { VEHICLE_TYPES, TIME_SLOTS } from "../utils/constants";
import { formatCurrency } from "../utils/helpers";
import { toast } from "react-toastify";
import Button from "../components/common/Button";

function ParkingSlots() {
  const navigate = useNavigate();
  const { slots, vehicles, bookSlot, calculateFee, loading, error } =
    useParkingContext();

  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingData, setBookingData] = useState({
    vehicleId: "",
    hours: 1,
  });
  const [filter, setFilter] = useState({
    status: "all",
    type: "all",
  });

  // Filter slots based on criteria
  const filteredSlots = slots.filter((slot) => {
    if (filter.status !== "all" && slot.status !== filter.status) return false;
    if (filter.type !== "all" && slot.type !== filter.type) return false;
    return true;
  });

  const handleBookSlot = (slot) => {
    if (slot.status !== "available") return;
    setSelectedSlot(slot);
  };

  const handleBookingSubmit = async () => {
    if (!bookingData.vehicleId || !bookingData.hours) {
      toast.error("Please select a vehicle and duration");
      return;
    }

    try {
      await bookSlot({
        slotId: selectedSlot.id,
        vehicleId: parseInt(bookingData.vehicleId),
        hours: bookingData.hours,
        endTime: new Date(
          Date.now() + bookingData.hours * 60 * 60 * 1000,
        ).toISOString(),
      });

      toast.success("Booking confirmed!");
      setSelectedSlot(null);
      setBookingData({ vehicleId: "", hours: 1 });
    } catch (err) {
      toast.error(err.message || "Booking failed");
    }
  };

  const getSlotStatusColor = (status) => {
    switch (status) {
      case "available":
        return "bg-green-100 border-green-300 text-green-800";
      case "occupied":
        return "bg-red-100 border-red-300 text-red-800";
      case "maintenance":
        return "bg-yellow-100 border-yellow-300 text-yellow-800";
      default:
        return "bg-gray-100 border-gray-300 text-gray-800";
    }
  };

  if (loading && slots.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Parking Slots
              </h1>
              <p className="text-gray-600">
                Find and book available parking spaces
              </p>
            </div>
            <Button onClick={() => navigate("/dashboard")} variant="secondary">
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Filter Slots
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={filter.status}
                onChange={(e) =>
                  setFilter((prev) => ({ ...prev, status: e.target.value }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Vehicle Type
              </label>
              <select
                value={filter.type}
                onChange={(e) =>
                  setFilter((prev) => ({ ...prev, type: e.target.value }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Types</option>
                {VEHICLE_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.icon} {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <Button
                onClick={() => setFilter({ status: "all", type: "all" })}
                variant="secondary"
                size="sm"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-8">
            {error}
          </div>
        )}

        {/* Slots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSlots.map((slot) => (
            <div
              key={slot.id}
              className={`
                bg-white border-2 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow
                ${getSlotStatusColor(slot.status)}
              `}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">
                    Slot {slot.slotNumber}
                  </h3>
                  <p className="text-sm opacity-75 capitalize">{slot.type}</p>
                </div>
                <div
                  className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                    slot.status === "available"
                      ? "bg-green-200 text-green-800"
                      : slot.status === "occupied"
                        ? "bg-red-200 text-red-800"
                        : "bg-yellow-200 text-yellow-800"
                  }`}
                >
                  {slot.status}
                </div>
              </div>

              {slot.status === "available" && (
                <Button
                  onClick={() => handleBookSlot(slot)}
                  className="w-full"
                  size="sm"
                >
                  Book Now
                </Button>
              )}
            </div>
          ))}
        </div>

        {filteredSlots.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No slots match your filters.
            </p>
            <Button
              onClick={() => setFilter({ status: "all", type: "all" })}
              variant="secondary"
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Booking Modal */}
        {selectedSlot && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Book Slot {selectedSlot.slotNumber}
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Select Vehicle
                    </label>
                    <select
                      value={bookingData.vehicleId}
                      onChange={(e) =>
                        setBookingData((prev) => ({
                          ...prev,
                          vehicleId: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Choose a vehicle</option>
                      {vehicles.map((vehicle) => (
                        <option key={vehicle.id} value={vehicle.id}>
                          {vehicle.number} - {vehicle.model}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Duration
                    </label>
                    <select
                      value={bookingData.hours}
                      onChange={(e) =>
                        setBookingData((prev) => ({
                          ...prev,
                          hours: parseInt(e.target.value),
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot.value} value={slot.value}>
                          {slot.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {bookingData.vehicleId && bookingData.hours && (
                    <div className="bg-blue-50 p-3 rounded-md">
                      <p className="text-sm text-blue-800">
                        Total Amount:{" "}
                        {formatCurrency(
                          calculateFee(
                            bookingData.hours,
                            vehicles.find(
                              (v) => v.id === parseInt(bookingData.vehicleId),
                            )?.type,
                          ),
                        )}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex space-x-4 mt-6">
                  <Button
                    onClick={() => setSelectedSlot(null)}
                    variant="secondary"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleBookingSubmit}
                    loading={loading}
                    className="flex-1"
                  >
                    Confirm Booking
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ParkingSlots;
