import Image from "next/image";
import styles from "./grids.module.css"
import create from "./creative.jpg"
import people from "./people.webp"
export default function Grids() {
    return (
        <>
            <div className={styles.Main}>
                <div className={styles.mainContainer}>
                    <div className={styles.top}>
                        <h3>Decades of building trust <br />build on results</h3>
                        <h2><span className={styles.Italic}>10+ years </span>of building expertise and <br />growing with our clients</h2>
                    </div>
                    <div className={styles.mid}>
                        <div className={styles.midTop}>
                            <div className={styles.midTopLeft}>
                                <div className={styles.content}>
                                    <h1>5.0</h1>
                                    <p>Average client rating on Clutch</p>
                                </div>
                                <div className={styles.content}>
                                    <h1>250+</h1>
                                    <p>Projects successfully completed in various niches</p>
                                </div>
                                <div className={styles.content}>
                                    <h1>5.0</h1>
                                    <p>Average client rating on Clutch</p>
                                </div>
                            </div>
                            <div className={styles.midTopRight}>
                                <div className={styles.cta}>
                                    <p>About us</p>
                                    <svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect x="6" y="6.00391" width="33" height="33" rx="16.5" fill="white" />
                                        <path d="M16.8985 15.3409C16.9132 15.5139 16.962 15.6881 17.0419 15.8537C17.1218 16.0192 17.2314 16.1729 17.3643 16.3058C17.4972 16.4387 17.6509 16.5483 17.8164 16.6282C17.982 16.7081 18.1562 16.7568 18.3291 16.7716L26.3024 17.4645L15.91 27.8569C15.685 28.0819 15.5756 28.4041 15.6059 28.7526C15.6362 29.1011 15.8036 29.4473 16.0715 29.7151C16.3393 29.983 16.6855 30.1504 17.034 30.1807C17.3825 30.211 17.7047 30.1016 17.9297 29.8766L28.3221 19.4842L29.0167 27.4591C29.0471 27.8082 29.2148 28.1551 29.4831 28.4234C29.7514 28.6917 30.0982 28.8594 30.4473 28.8898C30.7964 28.9201 31.1192 28.8105 31.3445 28.5851C31.5699 28.3597 31.6795 28.037 31.6492 27.6879L30.6802 16.5387C30.6655 16.3658 30.6168 16.1915 30.5369 16.026C30.4569 15.8604 30.3474 15.7067 30.2145 15.5738C30.0815 15.4409 29.9279 15.3314 29.7623 15.2514C29.5968 15.1715 29.4225 15.1228 29.2496 15.108L18.1004 14.1391C17.9274 14.1238 17.759 14.1427 17.605 14.1949C17.4509 14.247 17.3141 14.3313 17.2024 14.443C17.0908 14.5547 17.0064 14.6915 16.9543 14.8455C16.9021 14.9996 16.8832 15.168 16.8985 15.3409Z" fill="#101820" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={styles.lower}>
                        <div className={styles.mainLower}>
                            <div className={styles.mainLowerLeft}>
                                <Image
                                    src={create}
                                    alt="creativeText"
                                    className={styles.imgText}
                                />
                                <p>Integra Magna is a Design and Tech studio. We've helped everyone from first-time founders to enterprise marketing teams build brands that win, not just look good. We obsess over strategy, craft, and outcomes. </p>
                            </div>
                            <div className={styles.mainLowerRight}>
                                <Image
                                    src={people}
                                    alt="people"
                                    className={styles.imgPeople}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}