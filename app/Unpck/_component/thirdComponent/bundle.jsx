"use client"
import Image from "next/image";
import styles from "./bundle.module.css";
import redBag from "./redBag.png"
import asdf from "./asdf.png"
import jkl from "./jkl.png"
import { useState } from "react";
export default function Bundle() {

    const [active, setActive] = useState(0);
    const [variant, setVariant] = useState(0);

    const bundles = ["Bundle 1", "Bundle 2", "Bundle 3"];
    const variants = ["Water resistance fabric", "Extra tech accessories storage", "Padded shoulder straps"]
    return (
        <>
            <div className={styles.main}>
                <div className={styles.upper}>
                    <div className={styles.UpperTxt}>
                        <h1 className={styles.Choose}>CHOOSE YOUR PACK</h1>
                        <h1 className={styles.Bundle}>{bundles[active]}</h1>
                    </div>
                    <div className={styles.buttons}>
                        {bundles.map((label, i) => (
                            <button
                                key={i}
                                onClick={() => setActive(i)}
                                className={`${styles.buttonStyle} ${active === i ? styles.active : ""}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
                <div className={styles.Lower}>
                    <div className={styles.image}>
                        <svg width="30" height="35" viewBox="0 0 30 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.5" y="0.5" width="29" height="34" stroke="#8D8D8D" />
                            <rect x="0.5" y="0.5" width="29" height="34" stroke="black" stroke-opacity="0.2" />
                            <path d="M21.9231 6.96145L20.0011 5L9.53249 15.6899C9.36374 15.8612 9.22982 16.0649 9.13843 16.2892C9.04705 16.5136 9 16.7542 9 16.9972C9 17.2402 9.04705 17.4808 9.13843 17.7052C9.22982 17.9296 9.36374 18.1333 9.53249 18.3045L20.0011 29L21.9213 27.0386L12.0957 17L21.9231 6.96145Z" fill="#8D8D8D" />
                            <path d="M21.9231 6.96145L20.0011 5L9.53249 15.6899C9.36374 15.8612 9.22982 16.0649 9.13843 16.2892C9.04705 16.5136 9 16.7542 9 16.9972C9 17.2402 9.04705 17.4808 9.13843 17.7052C9.22982 17.9296 9.36374 18.1333 9.53249 18.3045L20.0011 29L21.9213 27.0386L12.0957 17L21.9231 6.96145Z" fill="black" fill-opacity="0.2" />
                        </svg>

                        <Image
                            src={redBag}
                            alt="redbag"
                            style={styles.RedImage}
                        />
                    </div>
                    <div className={styles.imgGridMob}>
                        <div className={styles.grid}>
                            <div className={styles.gridImage}>

                                <Image
                                    src={asdf}
                                    alt="asdf"
                                />
                            </div>
                            <div className={styles.gridTitle}>
                                <p>First Aid Kid </p>
                            </div>
                        </div>
                        <div className={styles.grid}>
                            <div className={styles.gridImage}>

                                <Image
                                    src={jkl}
                                    alt="jkl"
                                />
                            </div>
                            <div className={styles.gridTitle}>
                                <p>Kamal Shoes</p>                            </div>
                        </div>
                    </div>
                    <div className={styles.content}>
                        <div className={styles.contentText}>
                            <h1>Nomad Pro Modular Backpack</h1>
                            <p>A versatile modular backpack with customizable compartments, designed for tech gear, travel, and everyday carry.</p>
                        </div>
                        <div className={styles.bbuttons}>
                            {variants.map((label, i) => (
                                <button
                                    key={i}
                                    onClick={() => setVariant(i)}
                                    className={`${styles.variantButtons} ${variant === i ? styles.variantButtonsActive : ""}`}
                                >
                                    {label}
                                </button>
                            ))
                            }
                        </div>
                        <div className={styles.price}>
                            <div className={styles.priceTop}>
                                <div className={styles.Amount}>
                                    <h2>$10,000</h2>
                                </div>
                                <div className={styles.incl}>
                                    <p>( Inclusive of all taxes ) </p>
                                </div>
                            </div>
                            <div className={styles.priceBottom}>
                                <button className={styles.showDetails}>
                                    Show Details
                                </button>
                            </div>
                        </div>
                        <div className={styles.imgGrid}>
                            <div className={styles.grid}>
                                <div className={styles.gridImage}>

                                    <Image
                                        src={asdf}
                                        alt="asdf"
                                    />
                                </div>
                                <div className={styles.gridTitle}>
                                    <p>First Aid Kid </p>
                                </div>
                            </div>
                            <div className={styles.grid}>
                                <div className={styles.gridImage}>

                                    <Image
                                        src={jkl}
                                        alt="jkl"
                                    />
                                </div>
                                <div className={styles.gridTitle}>
                                    <p>Kamal Shoes</p>                            </div>
                            </div>
                            <div className={styles.grid}>
                                <div className={styles.gridImage}>

                                    <Image
                                        src={jkl}
                                        alt="jkl"
                                    />
                                </div>
                                <div className={styles.gridTitle}>
                                    <p>Kamal Shoes</p>                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </>
    )
}