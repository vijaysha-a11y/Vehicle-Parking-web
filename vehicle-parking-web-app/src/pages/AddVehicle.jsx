import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useVehicles } from "../hooks/useParking";
import { validateVehicleForm } from "../utils/validations";
import { VEHICLE_TYPES } from "../utils/constants";
import { toast } from "react-toastify";
import Button from "../components/common/Button";
import Input from "../components/common/Input";

function AddVehicle() {
  const navigate = useNavigate();
  const { addVehicle, loading, error } = useVehicles();

  const [formData, setFormData] = useState({
    number: "",
    type: "",
    model: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear field error when user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const validation = validateVehicleForm(formData);
    setFormErrors(validation.errors);
    setTouched({
      number: true,
      type: true,
      model: true,
    });

    if (!validation.isValid) {
      return;
    }

    try {
      await addVehicle(formData);
      toast.success("Vehicle added successfully!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message || "Failed to add vehicle");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Add New Vehicle
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Register your vehicle for parking bookings
          </p>
        </div>

        <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-10">
          {/* Global Error */}
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Vehicle Number"
              type="text"
              name="number"
              value={formData.number}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.number ? formErrors.number : ""}
              placeholder="e.g., KA01AB1234"
              required
              autoFocus
            />

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Vehicle Type <span className="text-red-500">*</span>
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`
                  w-full px-3 py-2 border rounded-md shadow-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  ${touched.type && formErrors.type ? "border-red-300" : "border-gray-300"}
                `}
                required
              >
                <option value="">Select vehicle type</option>
                {VEHICLE_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.icon} {type.label}
                  </option>
                ))}
              </select>
              {touched.type && formErrors.type && (
                <p className="text-sm text-red-600" role="alert">
                  {formErrors.type}
                </p>
              )}
            </div>

            <Input
              label="Vehicle Model"
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.model ? formErrors.model : ""}
              placeholder="e.g., Toyota Camry"
              required
            />

            <div className="flex space-x-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate("/dashboard")}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" loading={loading} className="flex-1">
                {loading ? "Adding..." : "Add Vehicle"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddVehicle;
