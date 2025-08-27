import styles from "./MortageForm.module.css";
import calcImg from "../../assets/icon-calculator.svg";
import { useState } from "react";

export default function MortageForm() {
  const [mortage, setMortage] = useState({
    amount: "",
    term: "",
    interestRate: "",
    mortageType: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const onSelectMortageType = (e) => {
    setMortage((prev) => ({ ...prev, mortageType: e.target.value }));
    console.log(mortage);
  };

  return (
    <form
      className={styles.mortageCalculator}
      noValidate
      onSubmit={handleSubmit}
    >
      <header className={styles["mortageCalculator__header"]}>
        <h1 className={styles["mortageCalculator__title"]}>
          Mortage Calculator
        </h1>
        <button
          className={styles["mortageCalculator__clear"]}
          type="button"
          aria-label="clear all buttons"
        >
          Clear All
        </button>
      </header>

      <div className={styles["mortageCalculator__field"]}>
        <label htmlFor="amount">Mortage Amount</label>

        <div className={styles["mortageCalculator__inputContainer"]}>
          <p>£</p>
          <input name="amount" id="amount" type="number" />
        </div>
      </div>

      <div className={styles["mortageCalculator__field"]}>
        <label htmlFor="term">Mortage Term</label>

        <div className={styles["mortageCalculator__inputContainer"]}>
          <input name="term" id="term" type="number" />
          <p>years</p>
        </div>
      </div>

      <div className={styles["mortageCalculator__field"]}>
        <label htmlFor="rate">Interest Rate</label>

        <div className={styles["mortageCalculator__inputContainer"]}>
          <input name="rate" id="rate" type="number" />
          <p>%</p>
        </div>
      </div>

      <fieldset className={styles["mortageCalculator__fieldset"]}>
        <legend className={styles["mortageCalculator__legend"]}>
          Mortage Type
        </legend>
        <label
          className={`${styles["mortageCalculator__radioLabel"]} ${
            mortage.mortageType === "repayment"
              ? styles["mortageCalculator__radioLabelSelected"]
              : ""
          }`}
        >
          <input
            name="mortageType"
            id="mortageType"
            type="radio"
            value="repayment"
            onChange={(e) => onSelectMortageType(e)}
          />
          Repayment
        </label>

        <label
          className={`${styles["mortageCalculator__radioLabel"]} ${
            mortage.mortageType === "interest"
              ? styles["mortageCalculator__radioLabelSelected"]
              : ""
          } `}
        >
          <input
            name="mortageType"
            id="mortageType"
            type="radio"
            value="interest"
            onChange={(e) => onSelectMortageType(e)}
          />
          Interest Only
        </label>
      </fieldset>

      <button className={styles["mortageCalculator__submit"]}>
        <img src={calcImg} alt="calculator icon" />
        Calculate Repayments
      </button>
    </form>
  );
}
