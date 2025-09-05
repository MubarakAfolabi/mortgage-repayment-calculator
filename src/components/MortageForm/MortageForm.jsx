import styles from "./MortageForm.module.css";
import calcImg from "../../assets/icon-calculator.svg";

export default function MortageForm({ mortage, setMortage }) {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const onSelectMortageType = (e) => {
    setMortage((prev) => ({ ...prev, mortageType: e.target.value }));
  };

  const onHandleInputChange = (e) => {
    setMortage((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const clearInputs = () => {
    setMortage({
      amount: "",
      term: "",
      interestRate: "",
      mortageType: "",
    });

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
        <div
          className={styles["mortageCalculator__clear"]}
          role="button"
          tabIndex={0}
          aria-label="clear all inputs"
          onClick={clearInputs}
        >
          Clear All
        </div>
      </header>

      <div className={styles["mortageCalculator__gridContainer"]}>
        <div
          className={`${styles["mortageCalculator__field"]} ${styles["mortageCalculator__gridItem--1"]}`}
        >
          <label htmlFor="amount">Mortage Amount</label>

          <div className={styles["mortageCalculator__inputContainer"]}>
            <p>£</p>
            <input
              name="amount"
              id="amount"
              type="number"
              value={mortage.amount}
              onChange={(e) => onHandleInputChange(e)}
            />
          </div>
        </div>

        <div className={styles["mortageCalculator__field"]}>
          <label htmlFor="term">Mortage Term</label>

          <div className={styles["mortageCalculator__inputContainer"]}>
            <input
              name="term"
              id="term"
              type="number"
              value={mortage.term}
              onChange={(e) => {
                onHandleInputChange(e);
              }}
            />
            <p>years</p>
          </div>
        </div>

        <div className={styles["mortageCalculator__field"]}>
          <label htmlFor="rate">Interest Rate</label>

          <div className={styles["mortageCalculator__inputContainer"]}>
            <input
              name="nterestRate"
              id="interestRate"
              type="number"
              value={mortage.interestRate}
              onChange={(e) => {
                onHandleInputChange(e);
              }}
            />
            <p>%</p>
          </div>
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
