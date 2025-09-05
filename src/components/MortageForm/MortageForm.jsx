import styles from "./MortageForm.module.css";
import { useState } from "react";
import calcImg from "../../assets/icon-calculator.svg";

export default function MortageForm({ mortage, setMortage, setResult }) {
  const [errors, setErrors] = useState({});

  const handleKeyDown = (e, func) => {
    if (e.key === "Enter" || e.key === " ") {
      func();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = handleValidity(mortage);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      if (mortage.mortageType === "repayment") {
        const repayments = calculateRepayments(
          mortage.amount,
          mortage.interestRate,
          mortage.term
        );
        setResult(repayments);
      } else {
        const repayments = calculateInterestOnly(
          mortage.amount,
          mortage.interestRate,
          mortage.term
        );
        setResult(repayments);
      }
    }
  };

  const onHandleInputChange = (e) => {
    const { id, value } = e.target;

    setMortage((prev) => ({ ...prev, [id]: value }));

    setErrors(() => {
      const newValues = { ...mortage, [id]: value };
      return handleValidity(newValues);
    });
  };

  const handleValidity = (values) => {
    const errors = {};
    const errorQuote = "This field is required";

    if (!values.amount || values.amount <= 0) {
      errors.amount = errorQuote;
    }

    if (!values.term || values.term <= 0) {
      errors.term = errorQuote;
    }

    if (!values.interestRate || values.interestRate <= 0) {
      errors.interestRate = errorQuote;
    }

    if (!values.mortageType) {
      errors.mortageType = errorQuote;
    }

    return errors;
  };

  const clearInputs = () => {
    setMortage({
      amount: "",
      term: "",
      interestRate: "",
      mortageType: "",
    });
    setErrors({});
    setResult(null);
  };

  const calculateRepayments = (amount, interestRate, term) => {
    const principal = Number(amount);
    const rate = Number(interestRate) / 100 / 12;
    const totalMonths = Number(term) * 12;
    const numerator = principal * rate * (1 + rate) ** totalMonths;
    const denominator = (1 + rate) ** totalMonths - 1;

    const monthlyRepayments = numerator / denominator;
    const totalRepayable = monthlyRepayments * totalMonths;

    return { monthlyRepayments, totalRepayable };
  };

  const calculateInterestOnly = (amount, interestRate, term) => {
    const principal = Number(amount);
    const rate = Number(interestRate) / 100 / 12;
    const totalMonths = Number(term) * 12;

    const monthlyRepayments = principal * rate;
    const totalRepayable = monthlyRepayments * totalMonths;

    return { monthlyRepayments, totalRepayable };
  };

  // console.log(calculateRepayments(300000, 5.25, 25));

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
        <div
          className={styles["mortageCalculator__clear"]}
          role="button"
          tabIndex={0}
          aria-label="clear all inputs"
          onClick={clearInputs}
          onKeyDown={(e) => handleKeyDown(e, clearInputs)}
        >
          Clear All
        </div>
      </header>

      <div className={styles["mortageCalculator__gridContainer"]}>
        <div
          className={`${styles["mortageCalculator__field"]} ${styles["mortageCalculator__gridItem--1"]}`}
        >
          <label htmlFor="amount">Mortage Amount</label>

          <div
            className={`${styles["mortageCalculator__inputContainer"]} ${
              errors.amount
                ? styles["mortageCalculator__inputContainer--error"]
                : styles["mortageCalculator__inputContainer--focus"]
            }`}
          >
            <p>£</p>
            <input
              name="amount"
              id="amount"
              type="number"
              value={mortage.amount.toLocaleString()}
              onChange={(e) => onHandleInputChange(e)}
            />
          </div>
          <p className={styles["mortageCalculator__errorText"]}>
            {errors.amount}
          </p>
        </div>

        <div className={styles["mortageCalculator__field"]}>
          <label htmlFor="term">Mortage Term</label>

          <div
            className={`${styles["mortageCalculator__inputContainer"]} ${
              errors.term
                ? styles["mortageCalculator__inputContainer--error"]
                : styles["mortageCalculator__inputContainer--focus"]
            }`}
          >
            <input
              name="term"
              id="term"
              type="number"
              value={mortage.term}
              onChange={(e) => onHandleInputChange(e)}
            />
            <p>years</p>
          </div>
          <p className={styles["mortageCalculator__errorText"]}>
            {errors.term}
          </p>
        </div>

        <div className={styles["mortageCalculator__field"]}>
          <label htmlFor="rate">Interest Rate</label>

          <div
            className={`${styles["mortageCalculator__inputContainer"]} ${
              errors.interestRate
                ? styles["mortageCalculator__inputContainer--error"]
                : styles["mortageCalculator__inputContainer--focus"]
            }`}
          >
            <input
              name="nterestRate"
              id="interestRate"
              type="number"
              value={mortage.interestRate}
              onChange={(e) => onHandleInputChange(e)}
            />
            <p>%</p>
          </div>
          <p className={styles["mortageCalculator__errorText"]}>
            {errors.interestRate}
          </p>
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
            checked={mortage.mortageType === "repayment"}
            onChange={(e) => onHandleInputChange(e)}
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
            checked={mortage.mortageType === "interest"}
            onChange={(e) => onHandleInputChange(e)}
          />
          Interest Only
        </label>
        <p className={styles["mortageCalculator__errorText"]}>
          {errors.mortageType}
        </p>
      </fieldset>

      <button className={styles["mortageCalculator__submit"]} type="submit">
        <img src={calcImg} alt="calculator icon" />
        Calculate Repayments
      </button>
    </form>
  );
}
