import Image from "next/image";
import styles from "./review.module.css";
import person from "./person.jpg";

const stars = [1, 2, 3, 4];

export default function Review() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {[0, 1, 2].map((i) => (
          <div key={i} className={styles.card}>
            <div className={styles.quoteIcon}>
              <svg width="22" height="17" viewBox="0 0 23 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g opacity="0.6">
                  <path d="M6.96844 0H9.56844V5.096H7.17644C6.08444 5.096 5.61644 5.408 5.61644 6.76V7.696H9.77644V16.9H0.000438V6.864C0.000438 2.236 2.54844 0 6.96844 0ZM19.3964 0H21.9964V5.096H19.6044C18.5124 5.096 18.0444 5.408 18.0444 6.76V7.696H22.2044V16.9H12.4284V6.864C12.4284 2.236 14.9764 0 19.3964 0Z" fill="#8D8D8D" />
                </g>
              </svg>
            </div>

            <p className={styles.body}>
              I honestly wasn't expecting it to be this good, but it completely
              surprised me. The quality, the feel, and the overall
              experience—everything exceeded my expectations.{" "}
              <strong>Highly recommended!</strong> I honestly wasn't expecting
              it to be this good, but it completely surprised me. The quality,
              the feel, and the overall experience—everything exceeded my
              expectations. Highly recommended!
            </p>

            <div className={styles.author}>
              <div className={styles.avatar}>
                <Image src={person} alt="Maria Lopez" width={44} height={44} />
              </div>
              <div>
                <p className={styles.name}>Maria Lopez</p>
                <div className={styles.stars}>
                  {stars.map((s) => (
                    <svg key={s} width="13" height="13" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.839 0L8.453 5.182H13.677L9.451 8.385L11.065 13.568L6.839 10.365L2.612 13.568L4.227 8.385L0.000 5.182H5.225L6.839 0Z" fill="#E0E721" />
                    </svg>
                  ))}
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6.839 0L8.453 5.182H13.677L9.451 8.385L11.065 13.568L6.839 10.365L2.612 13.568L4.227 8.385L0.000 5.182H5.225L6.839 0Z" fill="#E0E721" fillOpacity="0.4" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}