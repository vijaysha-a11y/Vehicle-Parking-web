import { AuthProvider } from "./context/AuthContext";
import { ParkingProvider } from "./context/ParkingContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <AuthProvider>
      <ParkingProvider>
        <AppRoutes />
      </ParkingProvider>
    </AuthProvider>
  );
}

export default App;
