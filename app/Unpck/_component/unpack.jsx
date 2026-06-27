import Image from "next/image";
import styles from "./unpack.module.css";
import img1 from "./01.png";
import img2 from "./02.png";
import img3 from "./03.png";
import bagimage from "./bagimage.png";

export default function Unpack() {
    return (
        <div className={styles.main}>
            <div className={styles.grid}>
                <div className={styles.left}>
                    <span className={styles.Mobhead}>
                        JOIN THE PACK
                    </span>
                    <Image
                        src={bagimage}
                        alt="image 1"
                        className={styles.image}
                    />

                </div>
                <div className={styles.right}>
                    <div className={styles.text}>
                        <div className={styles.upperhalf}>
                            <span className={styles.head}>
                                JOIN THE PACK
                            </span>
                            <h1>Nomad Pro Modular Bagpack</h1>
                        </div>
                        <div className={styles.lowerhalf}>
                            <p className={styles.para}>
                                Engineered for the modern adventurer featuring multiple compartments, secure straps, and ergonomic support for every journey.
                            </p>
                            <button className={styles.mainButton}>
                                EXPLORE MORE
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
