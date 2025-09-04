import "./App.css";
import MortageForm from "./components/MortageForm/MortageForm.jsx";
import Results from "./components/Results/Results.jsx";
import { useState } from "react";

function App() {
  const [mortage, setMortage] = useState({
    amount: "",
    term: "",
    interestRate: "",
    mortageType: "",
  });

  return (
    <main>
      <MortageForm mortage={mortage} setMortage={setMortage} />
      <Results />
    </main>
  );
}

export default App;
