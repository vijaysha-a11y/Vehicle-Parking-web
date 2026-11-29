import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={sidebarStyle}>
      <h2 style={logoStyle}>Parking App</h2>

      <nav style={navStyle}>
        <Link to="/" style={linkStyle}>
          Home
        </Link>

        <Link to="/dashboard" style={linkStyle}>
          Dashboard
        </Link>

        <Link to="/slots" style={linkStyle}>
          Parking Slots
        </Link>

        <Link to="/add-vehicle" style={linkStyle}>
          Add Vehicle
        </Link>

        <Link to="/history" style={linkStyle}>
          Booking History
        </Link>

        <Link to="/payment" style={linkStyle}>
          Payment
        </Link>
      </nav>
    </div>
  );
}

const sidebarStyle = {
  width: "250px",
  height: "100vh",
  backgroundColor: "#1e293b",
  color: "white",
  padding: "20px",
  position: "fixed",
  left: 0,
  top: 0,
};

const logoStyle = {
  textAlign: "center",
  marginBottom: "30px",
};

const navStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const linkStyle = {
  textDecoration: "none",
  color: "white",
  backgroundColor: "#334155",
  padding: "12px",
  borderRadius: "5px",
};

export default Sidebar;
