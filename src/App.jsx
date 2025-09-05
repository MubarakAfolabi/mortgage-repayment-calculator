import "./App.css";
import MortgageForm from "./components/MortgageForm/MortgageForm.jsx";
import Results from "./components/Results/Results.jsx";
import { useState } from "react";

function App() {
  const [mortgage, setMortgage] = useState({
    amount: "",
    term: "",
    interestRate: "",
    mortgageType: "",
  });

  const [result, setResult] = useState(null);

  return (
    <main>
      <MortgageForm
        mortgage={mortgage}
        setMortgage={setMortgage}
        setResult={setResult}
      />
      <Results result={result} />
    </main>
  );
}

export default App;
