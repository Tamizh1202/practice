import styles from "./form.module.css"

export default function Form() {
    return (
        <div className={styles.main}>
            <div className={styles.mainContainer}>
                <div className={styles.left}>
                    <div className={styles.txt}>
                        {/* <Image
                        /> */}
                        <p>Unlock exclusive privileges, preferred commissions, and access to The World of Al Huzaifa. Become a Signature Partner today.</p>
                    </div>
                </div>

                <div className={styles.formCard}>
                    <h2 className={styles.formTitle}>Apply for Access</h2>

                    <div className={styles.form}>
                        <div className={styles.row}>
                            <div className={styles.field}>
                                <input type="text" placeholder="First name*" className={styles.input} />
                            </div>
                            <div className={styles.field}>
                                <input type="text" placeholder="Last name*" className={styles.input} />
                            </div>
                        </div>

                        <div className={styles.row}>
                            <div className={styles.field}>
                                <input type="email" placeholder="Email address*" className={styles.input} />
                            </div>
                            <div className={styles.field}>
                                <input type="tel" placeholder="Mobile number*" className={styles.input} />
                            </div>
                        </div>

                        <div className={styles.row}>
                            <div className={styles.fieldFull}>
                                <input type="text" placeholder="Company name*" className={styles.input} />
                            </div>
                        </div>

                        <div className={styles.row}>
                            <div className={styles.field}>
                                <input type="text" placeholder="Company website" className={styles.input} />
                            </div>
                            <div className={styles.field}>
                                <input type="text" placeholder="Designation*" className={styles.input} />
                            </div>
                        </div>

                        <div className={styles.row}>
                            <div className={styles.field}>
                                <input type="text" placeholder="Rera number" className={styles.input} />
                            </div>
                            <div className={styles.field}>
                                <input type="text" placeholder="Instagram profile" className={styles.input} />
                            </div>
                        </div>

                        <div className={styles.row}>
                            <div className={styles.field}>
                                <select className={styles.select}>
                                    <option value="" disabled selected>Years of experience</option>
                                    <option>0–2 years</option>
                                    <option>3–5 years</option>
                                    <option>6–10 years</option>
                                    <option>10+ years</option>
                                </select>
                            </div>
                            <div className={styles.field}>
                                <select className={styles.select}>
                                    <option value="" disabled selected>Primary business</option>
                                    <option>Real Estate</option>
                                    <option>Interior Design</option>
                                    <option>Architecture</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>

                        <div className={styles.row}>
                            <div className={styles.fieldFull}>
                                <select className={styles.select}>
                                    <option value="" disabled selected>Monthly client referrals</option>
                                    <option>1–5</option>
                                    <option>6–10</option>
                                    <option>11–20</option>
                                    <option>20+</option>
                                </select>
                            </div>
                        </div>

                        <div className={styles.checkboxGroup}>
                            <label className={styles.checkboxLabel}>
                                <input type="checkbox" className={styles.checkbox} />
                                <span>I would like to receive updates regarding launches, events, collaborations and partner opportunities.</span>
                            </label>
                            <label className={styles.checkboxLabel}>
                                <input type="checkbox" className={styles.checkbox} />
                                <span>I confirm that all information provided is accurate. <a href="#" className={styles.link}>terms &amp; conditions</a>*</span>
                            </label>
                        </div>

                        <button className={styles.submitBtn}>Apply for Partnership</button>
                    </div>
                </div>
            </div>
        </div>
    )
}