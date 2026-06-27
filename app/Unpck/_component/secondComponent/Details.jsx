"use client";
import Image from "next/image";
import { useState } from "react";
import styles from "./Details.module.css";
import bagfront from "./bagfront.png";
import bagside from "./bagside.png";

const slides = [
    { src: bagfront, alt: "Bag Front" },
    { src: bagside, alt: "Bag Side" },
];

export default function Details() {
    const [index, setIndex] = useState(0);
    const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
    const next = () => setIndex((i) => (i + 1) % slides.length);

    return (
        <section className={styles.section}>

            <div className={styles.textBlock}>
                <h1 className={styles.heading}>NOMAD PRO <br /> MODULAR BACKPACK</h1>
                <p className={styles.para}>Engineered for the modern adventurer featuring multiple compartments, secure straps, and ergonomic support for every journey.</p>
                <button className={styles.btn}>EXPLORE BUTTON</button>
            </div>

            <div className={styles.imgOne}>
                <button className={styles.arrow} onClick={prev}>‹</button>
                <div className={styles.imgWrap}>
                    <Image
                        src={slides[index].src}
                        alt={slides[index].alt}
                        fill
                        style={{ objectFit: "contain" }}
                    />
                </div>
                <button className={styles.arrow} onClick={next}>›</button>
            </div>

            <div className={styles.imgTwo}>
                <p className={styles.label}>Nomad Xplorer</p>
                <div className={styles.imgAndArrows}>
                    <button className={styles.arrow} onClick={prev}>‹</button>
                    <div className={styles.imgWrap}>
                        <Image
                            src={slides[(index + 1) % slides.length].src}
                            alt={slides[(index + 1) % slides.length].alt}
                            fill
                            style={{ objectFit: "contain" }}
                        />
                    </div>
                    <button className={styles.arrow} onClick={next}>›</button>
                </div>
            </div>

        </section>
    );
}