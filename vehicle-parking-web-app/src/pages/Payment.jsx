function Payment() {
  const amount = 100;

  const handlePayment = () => {
    alert("Payment Successful");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Payment Page</h1>

      <h2>Total Amount: ₹{amount}</h2>

      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
}

export default Payment;
