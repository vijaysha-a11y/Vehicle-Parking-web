function Navbar() {
  return (
    <div style={navbarStyle}>
      <h2>Vehicle Parking System</h2>

      <div style={rightSection}>
        <span>Welcome Vijay</span>

        <button style={buttonStyle}>Logout</button>
      </div>
    </div>
  );
}

const navbarStyle = {
  height: "70px",
  backgroundColor: "#0f172a",
  color: "white",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 30px",
  position: "fixed",
  top: 0,
  left: "250px",
  right: 0,
};

const rightSection = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
};

const buttonStyle = {
  padding: "8px 15px",
  border: "none",
  borderRadius: "5px",
  backgroundColor: "#2563eb",
  color: "white",
  cursor: "pointer",
};

export default Navbar;
