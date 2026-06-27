import Image from "next/image";
import styles from "./stand.module.css"
import slize01 from "./slize01.png"
import slize02 from "./slize02.png"
import slize03 from "./slize03.png"
import slize04 from "./slize04.png"
import slize05 from "./slize05.png"
export default function stand() {
    return (
        <>

            <div className={styles.main}>
                <div className={styles.container}>
                    <div className={styles.top}>
                        <h1 className={styles.head}>What we stand for</h1>
                        <p className={styles.para}>A Brand is more than materials  and hardware. These principles guide every UNPCK decision from zipping to zoning. </p>
                    </div>
                    <div className={styles.bottom}>
                        <div className={styles.content}>
                            <div className={styles.grid}>
                                <Image
                                    src={slize01}
                                    alt="firstPic"
                                />
                                <h1 className={styles.gridNumber}>01</h1>
                                {/* <p className={styles.info}>One system, multiple configurations. So you pack once and move freely. </p> */}
                                <h1 className={styles.gridText}>Modularity First</h1>
                            </div> <div className={styles.grid}>
                                <Image
                                    src={slize02}
                                    alt="secondPic"
                                />
                                <h1 className={styles.gridNumber}>02</h1>
                                {/* <p className={styles.info}>One system, multiple configurations. So you pack once and move freely. </p> */}
                                <h1 className={styles.gridText}>Function over full</h1>
                            </div>
                            <div className={styles.grid}>
                                <Image
                                    src={slize03}
                                    alt="firstPic"
                                />
                                <h1 className={styles.gridNumber}>03</h1>
                                {/* <p className={styles.info}>One system, multiple configurations. So you pack once and move freely. </p> */}
                                <h1 className={styles.gridText}>Build to last</h1>
                            </div>
                            <div className={styles.grid}>
                                <Image
                                    src={slize04}
                                    alt="firstPic"
                                />
                                <h1 className={styles.gridNumber}>04</h1>
                                {/* <p className={styles.info}>One system, multiple configurations. So you pack once and move freely. </p> */}
                                <h1 className={styles.gridText}>Minimal by choice</h1>
                            </div>
                            <div className={styles.grid}>
                                <Image
                                    src={slize05}
                                    alt="firstPic"
                                />
                                <h1 className={styles.gridNumber}>05</h1>
                                {/* <p className={styles.info}>One system, multiple configurations. So you pack once and move freely. </p> */}
                                <h1 className={styles.gridText}>Community driven</h1>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}