import { useState } from "react";
import "./styles.css";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [emi, setEmi] = useState<number | null>(null);
  const [interest, setInterest] = useState<number | null>(null);
  const [error, setError] = useState("");

  const calculateEMI = () => {
    setError("");
    setEmi(null);
    setInterest(null);

    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (!amount || !rate || !tenure) {
      setError("Please fill in all fields.");
      return;
    }

    if (!Number.isFinite(principal) || principal <= 0) {
      setError("Loan amount must be greater than zero.");
      return;
    }

    if (!Number.isFinite(annualRate) || annualRate < 0) {
      setError("Interest rate cannot be negative.");
      return;
    }

    if (!Number.isFinite(years) || years <= 0) {
      setError("Tenure must be greater than zero.");
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    const monthlyEMI =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

    setEmi(monthlyEMI);
    setInterest(monthlyEMI * months - principal);
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <div className="container">
      <div className="calculator">
        <h1>Loan EMI Calculator</h1>
        <p>Calculate your monthly loan payments easily.</p>

        <label>Loan Amount (₹)</label>
        <input
          type="number"
          placeholder="Enter loan amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
        />

        <label>Annual Interest Rate (%)</label>
        <input
          type="number"
          placeholder="Enter interest rate"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          min="0"
          step="any"
        />

        <label>Loan Tenure (Years, decimals allowed)</label>
        <input
          type="number"
          placeholder="Enter tenure in years"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          min="0"
          step="any"
        />

        <button onClick={calculateEMI}>Calculate EMI</button>

        {error && <p className="error">{error}</p>}

        {emi !== null && interest !== null && (
          <div className="results">
            <h2>Calculation Results</h2>
            <p>
              Monthly EMI: <strong>{formatCurrency(emi)}</strong>
            </p>
            <p>
              Total Interest: <strong>{formatCurrency(interest)}</strong>
            </p>
            <p>
              Total Payment:{" "}
              <strong>{formatCurrency(emi * Number(tenure) * 12)}</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
