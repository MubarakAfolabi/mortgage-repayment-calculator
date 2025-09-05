import styles from "./MortgageForm.module.css";
import { useState } from "react";
import calcImg from "../../assets/icon-calculator.svg";

export default function MortgageForm({ mortgage, setMortgage, setResult }) {
  const [errors, setErrors] = useState({});

  const handleKeyDown = (e, func) => {
    if (e.key === "Enter" || e.key === " ") {
      func();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = handleValidity(mortgage);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      if (mortgage.mortgageType === "repayment") {
        const repayments = calculateRepayments(
          mortgage.amount,
          mortgage.interestRate,
          mortgage.term
        );
        setResult(repayments);
      } else {
        const repayments = calculateInterestOnly(
          mortgage.amount,
          mortgage.interestRate,
          mortgage.term
        );
        setResult(repayments);
      }
    }
  };

  const onHandleInputChange = (e) => {
    const { id, value } = e.target;

    setMortgage((prev) => ({ ...prev, [id]: value }));

    setErrors(() => {
      const newValues = { ...mortgage, [id]: value };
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

    if (!values.mortgageType) {
      errors.mortgageType = errorQuote;
    }

    return errors;
  };

  const clearInputs = () => {
    setMortgage({
      amount: "",
      term: "",
      interestRate: "",
      mortgageType: "",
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

  return (
    <form
      className={styles.mortgageCalculator}
      noValidate
      onSubmit={handleSubmit}
    >
      <header className={styles["mortgageCalculator__header"]}>
        <h1 className={styles["mortgageCalculator__title"]}>
          Mortgage Calculator
        </h1>
        <div
          className={styles["mortgageCalculator__clear"]}
          role="button"
          tabIndex={0}
          aria-label="clear all inputs"
          onClick={clearInputs}
          onKeyDown={(e) => handleKeyDown(e, clearInputs)}
        >
          Clear All
        </div>
      </header>

      <div className={styles["mortgageCalculator__gridContainer"]}>
        <div
          className={`${styles["mortgageCalculator__field"]} ${styles["mortgageCalculator__gridItem--1"]}`}
        >
          <label htmlFor="amount">Mortgage Amount</label>

          <div
            className={`${styles["mortgageCalculator__inputContainer"]} ${
              errors.amount
                ? styles["mortgageCalculator__inputContainer--error"]
                : styles["mortgageCalculator__inputContainer--focus"]
            }`}
          >
            <p>£</p>
            <input
              name="amount"
              id="amount"
              type="number"
              min
              value={mortgage.amount.toLocaleString()}
              onChange={(e) => onHandleInputChange(e)}
            />
          </div>
          {errors.amount && (
            <p className={styles["mortgageCalculator__errorText"]}>
              {errors.amount}
            </p>
          )}
        </div>

        <div className={styles["mortgageCalculator__field"]}>
          <label htmlFor="term">Mortgage Term</label>

          <div
            className={`${styles["mortgageCalculator__inputContainer"]} ${
              errors.term
                ? styles["mortgageCalculator__inputContainer--error"]
                : styles["mortgageCalculator__inputContainer--focus"]
            }`}
          >
            <input
              name="term"
              id="term"
              type="number"
              value={mortgage.term}
              onChange={(e) => onHandleInputChange(e)}
            />
            <p>years</p>
          </div>
          {errors.term && (
            <p className={styles["mortgageCalculator__errorText"]}>
              {errors.term}
            </p>
          )}
        </div>

        <div className={styles["mortgageCalculator__field"]}>
          <label htmlFor="rate">Interest Rate</label>

          <div
            className={`${styles["mortgageCalculator__inputContainer"]} ${
              errors.interestRate
                ? styles["mortgageCalculator__inputContainer--error"]
                : styles["mortgageCalculator__inputContainer--focus"]
            }`}
          >
            <input
              name="nterestRate"
              id="interestRate"
              type="number"
              min={0.1}
              max={15}
              value={mortgage.interestRate}
              onChange={(e) => onHandleInputChange(e)}
            />
            <p>%</p>
          </div>
          {errors.interestRate && (
            <p className={styles["mortgageCalculator__errorText"]}>
              {errors.interestRate}
            </p>
          )}
        </div>
      </div>

      <fieldset className={styles["mortgageCalculator__fieldset"]}>
        <legend className={styles["mortgageCalculator__legend"]}>
          Mortgage Type
        </legend>
        <label
          className={`${styles["mortgageCalculator__radioLabel"]} ${
            mortgage.mortgageType === "repayment"
              ? styles["mortgageCalculator__radioLabelSelected"]
              : ""
          }`}
        >
          <input
            name="mortgageType"
            id="mortgageType"
            type="radio"
            value="repayment"
            checked={mortgage.mortgageType === "repayment"}
            onChange={(e) => onHandleInputChange(e)}
          />
          Repayment
        </label>

        <label
          className={`${styles["mortgageCalculator__radioLabel"]} ${
            mortgage.mortgageType === "interest"
              ? styles["mortgageCalculator__radioLabelSelected"]
              : ""
          } `}
        >
          <input
            name="mortgageType"
            id="mortgageType"
            type="radio"
            value="interest"
            checked={mortgage.mortgageType === "interest"}
            onChange={(e) => onHandleInputChange(e)}
          />
          Interest Only
        </label>
        {errors.mortgageType && (
          <p className={styles["mortgageCalculator__errorText"]}>
            {errors.mortgageType}
          </p>
        )}
      </fieldset>

      <button className={styles["mortgageCalculator__submit"]} type="submit">
        <img src={calcImg} alt="calculator icon" />
        Calculate Repayments
      </button>
    </form>
  );
}
