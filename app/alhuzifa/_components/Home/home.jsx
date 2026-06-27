import Image from "next/image";
import alhuzifaCard from "./alhuzifaCard.png";
import alhuzifaTitle from "./alhuzifaTitle.png"
import styles from "./home.module.css"
import TheSignaturePartnersCard from "./TheSignaturePartnersCard.png";
import yearsofShaping from "./50yearsofShaping.png";
export default function Home() {
    return (
        <>
            <div className={styles.main}>
                <div className={styles.mainContainer}>
                    <div className={styles.content}>
                        <div className={styles.topContent}>
                            <Image
                                src={alhuzifaTitle}
                                alt="title"
                            />
                        </div>

                        <div className={styles.bottomContent}>
                            <div className={styles.bottomContentLeft}>
                                <h2 className={styles.invitation}>
                                    A PRIVILAGED INVITATION
                                </h2>
                                <Image
                                    src={TheSignaturePartnersCard}
                                    alt="card"
                                />
                                <p className={styles.para}>
                                    Created for our trusted broker and design partners unlocking preferred commissions, priority access, and a relationship built on shared standards of excellence.
                                </p>
                                <button className={styles.Apply}>
                                    Apply Now <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </button>
                            </div>


                            <div className={styles.bottomContentRight}>
                                <div className={styles.card}>
                                    <Image
                                        src={alhuzifaCard}
                                        alt="card"
                                    />
                                </div>
                                <div className={styles.years}>
                                    
                                    <Image
                                        src={yearsofShaping}
                                        alt="years"
                                    />
                                    <p className={styles.live}>the way you live</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={styles.Scroll}>
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.75 1.96875H12.25C10.4521 1.97078 8.72846 2.68588 7.45717 3.95717C6.18588 5.22846 5.47078 6.95212 5.46875 8.75V19.25C5.47078 21.0479 6.18588 22.7715 7.45717 24.0428C8.72846 25.3141 10.4521 26.0292 12.25 26.0312H15.75C17.5479 26.0292 19.2715 25.3141 20.5428 24.0428C21.8141 22.7715 22.5292 21.0479 22.5312 19.25V8.75C22.5292 6.95212 21.8141 5.22846 20.5428 3.95717C19.2715 2.68588 17.5479 1.97078 15.75 1.96875ZM21.2188 19.25C21.217 20.6999 20.6403 22.0899 19.6151 23.1151C18.5899 24.1403 17.1999 24.717 15.75 24.7188H12.25C10.8001 24.717 9.41014 24.1403 8.38493 23.1151C7.35971 22.0899 6.78299 20.6999 6.78125 19.25V8.75C6.78299 7.30013 7.35971 5.91014 8.38493 4.88493C9.41014 3.85971 10.8001 3.28299 12.25 3.28125H15.75C17.1999 3.28299 18.5899 3.85971 19.6151 4.88493C20.6403 5.91014 21.217 7.30013 21.2188 8.75V19.25ZM14.6562 8.58484V19.413L16.1612 17.9091C16.2857 17.7931 16.4502 17.73 16.6202 17.733C16.7902 17.736 16.9524 17.8049 17.0727 17.9251C17.1929 18.0454 17.2618 18.2076 17.2648 18.3776C17.2678 18.5476 17.2047 18.7122 17.0888 18.8366L14.4638 21.4616C14.3407 21.5845 14.1739 21.6535 14 21.6535C13.8261 21.6535 13.6593 21.5845 13.5363 21.4616L10.9113 18.8366C10.7953 18.7122 10.7322 18.5476 10.7352 18.3776C10.7382 18.2076 10.8071 18.0454 10.9273 17.9251C11.0476 17.8049 11.2098 17.736 11.3798 17.733C11.5498 17.73 11.7143 17.7931 11.8387 17.9091L13.3438 19.4152V8.58703L11.8387 10.0887C11.7143 10.2047 11.5498 10.2678 11.3798 10.2648C11.2098 10.2618 11.0476 10.1929 10.9273 10.0727C10.8071 9.95243 10.7382 9.79022 10.7352 9.62021C10.7322 9.45019 10.7953 9.28565 10.9113 9.16125L13.5363 6.53625C13.6593 6.41336 13.8261 6.34433 14 6.34433C14.1739 6.34433 14.3407 6.41336 14.4638 6.53625L17.0888 9.16125C17.1532 9.22133 17.2049 9.29378 17.2408 9.37428C17.2767 9.45478 17.296 9.54168 17.2975 9.62979C17.2991 9.71791 17.2829 9.80543 17.2499 9.88715C17.2169 9.96886 17.1677 10.0431 17.1054 10.1054C17.0431 10.1677 16.9689 10.2169 16.8871 10.2499C16.8054 10.2829 16.7179 10.2991 16.6298 10.2975C16.5417 10.296 16.4548 10.2767 16.3743 10.2408C16.2938 10.2049 16.2213 10.1532 16.1612 10.0887L14.6562 8.58484Z" fill="#414141" />
                        </svg>
                        <p>Scroll to know more</p>
                    </div>

                </div>
            </div>
        </>
    )
}