"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./top.module.css"
import oneone from "./oneone.png"
import onetwo from "./onetwo.png"
import onethree from "./onthree.png"
import twoone from "./twoone.png"
import twotwo from "./twotwo.png"
import twofinal from "./twolast.png"

const DUMMY_IMAGES = [oneone, onetwo, onethree, twoone, twotwo, twofinal];

const projects = [
    { src: oneone,   alt: "White Mantis",          title: "White Mantis",          sub: "UI/UX Design | Mobile Application Development" },
    { src: onetwo,   alt: "Prestige University",    title: "Prestige University",   sub: "Branding | UI/UX Design" },
    { src: onethree, alt: "Decathlon",              title: "Decathlon",             sub: "Event Design | Branding" },
    { src: twoone,   alt: "Motivata",               title: "Motivata",              sub: "Branding | UI/UX Design" },
    { src: twotwo,   alt: "The Indian Luxury Expo", title: "The Indian Luxury Expo",sub: "Event Design | Branding" },
    { src: twofinal, alt: "ADND",                   title: "ADND",                  sub: "UI/UX Design | Mobile Application Development" },
];

const ArrowSvg = ({ id }) => (
    <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.arrow}>
        <rect width="29" height="29" rx="14.5" fill="#101820" />
        <g clipPath={`url(#clip_${id})`}>
            <path d="M10.3722 9.8781C10.372 9.99532 10.3937 10.1114 10.4361 10.2198C10.4786 10.3281 10.5408 10.4265 10.6193 10.5094C10.6979 10.5923 10.7911 10.658 10.8937 10.7028C10.9964 10.7475 11.1064 10.7705 11.2174 10.7703L16.3374 10.7703L9.02881 18.4849C8.87058 18.6519 8.78168 18.8785 8.78168 19.1147C8.78168 19.3509 8.87058 19.5774 9.02881 19.7445C9.18705 19.9115 9.40166 20.0053 9.62543 20.0053C9.84921 20.0053 10.0638 19.9115 10.2221 19.7445L17.5307 12.0298L17.5317 17.4353C17.5317 17.6719 17.6207 17.8989 17.7792 18.0662C17.9377 18.2335 18.1527 18.3275 18.3769 18.3275C18.601 18.3275 18.816 18.2335 18.9745 18.0662C19.133 17.8989 19.2221 17.6719 19.2221 17.4353L19.2221 9.8781C19.2223 9.76088 19.2005 9.64478 19.1581 9.53644C19.1157 9.42811 19.0535 9.32968 18.975 9.24679C18.8964 9.1639 18.8032 9.09819 18.7006 9.05343C18.5979 9.00867 18.4879 8.98573 18.3769 8.98593L11.2174 8.98593C11.1064 8.98573 10.9964 9.00867 10.8937 9.05343C10.7911 9.09819 10.6979 9.1639 10.6193 9.24679C10.5408 9.32967 10.4786 9.42811 10.4361 9.53644C10.3937 9.64478 10.372 9.76088 10.3722 9.8781Z" fill="white" />
        </g>
        <defs>
            <clipPath id={`clip_${id}`}>
                <rect width="18" height="19" fill="white" transform="matrix(-1 0 0 1 23 5)" />
            </clipPath>
        </defs>
    </svg>
);

export default function Top() {
    const [active, setActive] = useState(null);

    return (
        <>
            <div className={styles.main}>
                <div className={styles.mainContainer}>
                    <div className={styles.head}>
                        <h1>From start-ups to enterprises <br /> <span className={styles.Italic}>our works prove themselves</span></h1>
                    </div>
                    <div className={styles.body}>
                        {projects.map((p, i) => (
                            <div key={p.title} className={styles.content} onClick={() => setActive(p)}>
                                <div className={styles.imgWrap}>
                                    <Image src={p.src} alt={p.alt} className={styles.img} />
                                </div>
                                <div className={styles.bottom}>
                                    <div className={styles.bottomtxt}>
                                        <h1>{p.title}</h1>
                                        <p>{p.sub}</p>
                                    </div>
                                    <ArrowSvg id={i} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Popup */}
            {active && (
                <div className={styles.overlay} onClick={() => setActive(null)}>
                    <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
                        <button className={styles.closeBtn} onClick={() => setActive(null)}>✕</button>
                        <div className={styles.popupHead} style={{textAlign:"center"}}>
                            <h2>{active.title}</h2>
                            <p>{active.sub}</p>
                        </div>
                        <div className={styles.popupGrid}>
                            {DUMMY_IMAGES.map((img, i) => (
                                <div key={i} className={styles.popupImgWrap}>
                                    <Image src={img} alt={`${active.title} ${i + 1}`} className={styles.popupImg} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
