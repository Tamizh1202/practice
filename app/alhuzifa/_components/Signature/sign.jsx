import Image from "next/image"
import styles from "./sign.module.css"
export default function Sign() {
    return(
        <>
            <div className={styles.main}>
                <div className={styles.container}>
                    <div className={styles.TopContainer}>
                        <h3>Reserved for our Signature Partners. <br/>
                            Your gateway to exclusive privileges, curated rewards, and elevated experiences with Al Huzaifa.</h3>
                    </div>
                    <div className={styles.BottomContainer}>
                        <h3>Signature Privileges</h3>
                        <div className={styles.flex}>
                            <div className={styles.cell}>
                                <div className={styles.Head}>
                                    <h3>Furniture Collections</h3>
                                    <h5>8–10% Commission</h5>
                                </div>

                                <div className={styles.Body}>
                                    <p>Earn a preferred commission across Al Huzaifa's curated furniture collections. Access timeless designs, signature collections, and premium furnishings trusted by discerning homeowners and designers.</p>
                                </div>

                            </div>
                            <div className={styles.cell}>
                                <div className={styles.Head}>
                                    <h3>Furniture Collections</h3>
                                    <h5>8–10% Commission</h5>
                                </div>

                                <div className={styles.Body}>
                                    <p>Earn a preferred commission across Al Huzaifa's curated furniture collections. Access timeless designs, signature collections, and premium furnishings trusted by discerning homeowners and designers.</p>
                                </div>

                            </div>
                            <div className={styles.cell}>
                                <div className={styles.Head}>
                                    <h3>Furniture Collections</h3>
                                    <h5>8–10% Commission</h5>
                                </div>

                                <div className={styles.Body}>
                                    <p>Earn a preferred commission across Al Huzaifa's curated furniture collections. Access timeless designs, signature collections, and premium furnishings trusted by discerning homeowners and designers.</p>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
