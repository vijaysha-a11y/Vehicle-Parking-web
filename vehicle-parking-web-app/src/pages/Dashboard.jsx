import { useAuth } from "../hooks/useAuth";
import { useParkingContext } from "../context/ParkingContext";
import { Link } from "react-router-dom";
import { formatCurrency } from "../utils/helpers";
import Button from "../components/common/Button";

function Dashboard() {
  const { user, logout } = useAuth();
  const {
    bookings,
    vehicles,
    availableSlotsCount,
    totalSlotsCount,
    activeBookingsCount,
    loading,
  } = useParkingContext();

  const stats = [
    {
      title: "Total Parking Slots",
      value: totalSlotsCount,
      color: "bg-blue-500",
    },
    {
      title: "Available Slots",
      value: availableSlotsCount,
      color: "bg-green-500",
    },
    {
      title: "Active Bookings",
      value: activeBookingsCount,
      color: "bg-yellow-500",
    },
    {
      title: "Your Vehicles",
      value: vehicles.length,
      color: "bg-purple-500",
    },
  ];

  const recentBookings = bookings.slice(0, 3);

  if (loading) {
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
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user?.name}!</p>
            </div>
            <Button onClick={logout} variant="secondary">
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white overflow-hidden shadow rounded-lg"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-8 h-8 ${stat.color} rounded-md flex items-center justify-center`}
                    >
                      <span className="text-white font-bold text-sm">
                        {stat.value}
                      </span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.title}
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {stat.value}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/slots">
                <Button className="w-full" variant="primary">
                  Book Parking Slot
                </Button>
              </Link>
              <Link to="/add-vehicle">
                <Button className="w-full" variant="secondary">
                  Add New Vehicle
                </Button>
              </Link>
              <Link to="/history">
                <Button className="w-full" variant="secondary">
                  View Booking History
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-900">
              Recent Bookings
            </h3>
            <Link to="/history">
              <Button variant="secondary" size="sm">
                View All
              </Button>
            </Link>
          </div>
          <div className="p-6">
            {recentBookings.length > 0 ? (
              <div className="space-y-4">
                {recentBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-900">
                        Slot {booking.slotNumber}
                      </p>
                      <p className="text-sm text-gray-600">
                        {booking.vehicleNumber} • {booking.status}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">
                        {formatCurrency(booking.amount)}
                      </p>
                      <p className="text-sm text-gray-600">
                        {new Date(booking.startTime).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                No bookings yet.{" "}
                <Link to="/slots" className="text-blue-600 hover:text-blue-500">
                  Book your first slot
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
