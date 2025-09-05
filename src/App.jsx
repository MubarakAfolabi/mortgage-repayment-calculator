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

  const [result, setResult] = useState(null);

  return (
    <main>
      <MortageForm
        mortage={mortage}
        setMortage={setMortage}
        setResult={setResult}
        result={result}
      />
      <Results result={result} />
    </main>
  );
}

export default App;
