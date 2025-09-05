import styles from "./Results.module.css";

import emptyImg from "../../assets/illustration-empty.svg";

export default function Results({ result }) {
  return (
    <section
      className={`${styles.results} ${
        result === null ? styles.emptyResult : ""
      }`}
    >
      {result === null ? (
        <>
          <img src={emptyImg} alt="Illustration for Empty state" />
          <h2>Results shown here</h2>
          <p className={styles.emptyResults__description}>
            Complete the form and click 'calculate repayments to see what your
            monthly repayments would be.
          </p>
        </>
      ) : (
        <>
          <h2>Your results</h2>
          <p className={styles.results__description}>
            Your results are shown below based on the information you provided.
            To adjust the results, edit the form and click "calculate
            repayments" again.
          </p>

          <div className={styles["results__summary"]}>
            <div className={styles["results__overlay"]}></div>

            <div className={styles["results__item"]}>
              <p className={styles["results__label"]}>
                Your monthly repayments
              </p>
              <div className={styles["results__value--monthly"]}>
                £{Number(result.monthlyRepayments.toFixed(2)).toLocaleString()}
              </div>
            </div>

            <hr className={styles["results__divider"]} />

            <div className={styles["results__item"]}>
              <p className={styles["results__label"]}>
                Total you'll repay over the term
              </p>
              <div className={styles["results__value--term"]}>
                £{Number(result.totalRepayable.toFixed(2)).toLocaleString()}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
