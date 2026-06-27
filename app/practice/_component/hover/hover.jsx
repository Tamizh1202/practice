"use client";

import { useState } from "react";
import styles from "./hover.module.css";
import tilt1 from "./tilt1.png";
import tilt2 from "./tilt2.png";

const mockupImages = [tilt1.src, tilt2.src];

const industries = [
    {
        name: "Food & Beverages",
        bubbles: ["Cafés", "QSR Chains", "FMCG Brands", "Packaged Foods"],
        images: mockupImages,
    },
    {
        name: "Hotel & Resort",
        bubbles: ["Boutique Hotels", "Luxury Resorts", "Hospitality", "Serviced Stays"],
        images: mockupImages,
    },
    {
        name: "Fintech & SaaS",
        bubbles: ["Banking", "Investment Firms", "Fintech Platforms", "Insurance"],
        images: mockupImages,
    },
    {
        name: "Real Estate",
        bubbles: ["Developers", "Luxury Properties", "Co-living", "Commercial"],
        images: mockupImages,
    },
    {
        name: "Healthcare & Wellness",
        bubbles: ["Clinics", "Wellness Brands", "MedTech", "Pharma"],
        images: mockupImages,
    },
    {
        name: "Education",
        bubbles: ["Universities", "EdTech", "K-12 Schools", "Coaching"],
        images: mockupImages,
    },
    {
        name: "Media & Entertainment",
        bubbles: ["Streaming", "Film Studios", "Gaming", "Podcasts"],
        images: mockupImages,
    },
    {
        name: "Professional Services",
        bubbles: ["Law Firms", "Consultancies", "Agencies", "Accounting"],
        images: mockupImages,
    },
    {
        name: "Lifestyle & Retail",
        bubbles: ["Fashion", "Luxury Goods", "D2C Brands", "Beauty"],
        images: mockupImages,
    },
];

const BUBBLE_COLORS = ["#fce4ec", "#e8f5e9", "#fff8e1", "#e3f2fd"];

export default function Hover() {
    const [activeIndex, setActiveIndex] = useState(null);
    const [mobActiveIndex, setMobActiveIndex] = useState(null);

    const handleMobClick = (i) => {
        setMobActiveIndex(mobActiveIndex === i ? null : i);
    };

    return (
        <div className={styles.main}>
            <div className={styles.mainContainer}>
                <div className={styles.Head}>
                    <div className={styles.Top}>
                        <h1>Ideas That Scale Across <span className={styles.Italic}>Industries</span></h1>
                        <p>We partner with brands across diverse sectors to create meaningful experiences that drive growth and impact</p>
                    </div>

                    <div className={styles.Bottom}>
                        {industries.map((industry, i) => (
                            <div key={industry.name} className={styles.industryWrapper}>
                                {/* The row itself */}
                                <div
                                    className={styles.industryRow}
                                    onMouseEnter={() => setActiveIndex(i)}
                                    onMouseLeave={() => setActiveIndex(null)}
                                    onClick={() => handleMobClick(i)}
                                >
                                    <span className={styles.staticLabel}>
                                        {industry.name}
                                        <span className={styles.svgIcon}>
                                            <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M7.72 1.26129C7.58752 1.11912 7.5154 0.931071 7.51882 0.73677C7.52225 0.542469 7.60097 0.357083 7.73838 0.21967C7.87579 0.0822568 8.06118 0.00354506 8.25548 0.000116847C8.44978 -0.00331137 8.63783 0.0688116 8.78 0.201292L12.78 4.20129C12.9205 4.34192 12.9993 4.53254 12.9993 4.73129C12.9993 4.93004 12.9205 5.12067 12.78 5.26129L8.78 9.26129C8.71134 9.33498 8.62854 9.39408 8.53654 9.43507C8.44454 9.47606 8.34523 9.49811 8.24452 9.49988C8.14382 9.50166 8.04379 9.48314 7.9504 9.44541C7.85701 9.40769 7.77218 9.35155 7.70096 9.28033C7.62974 9.20911 7.5736 9.12428 7.53588 9.03089C7.49816 8.9375 7.47963 8.83747 7.48141 8.73677C7.48318 8.63607 7.50523 8.53675 7.54622 8.44475C7.58721 8.35275 7.64631 8.26995 7.72 8.20129L10.44 5.48129H0.75C0.551088 5.48129 0.360322 5.40227 0.21967 5.26162C0.0790175 5.12097 0 4.9302 0 4.73129C0 4.53238 0.0790175 4.34161 0.21967 4.20096C0.360322 4.06031 0.551088 3.98129 0.75 3.98129H10.44L7.72 1.26129Z" fill="black" />
                                            </svg>
                                        </span>
                                    </span>
                                    <div className={styles.marqueeClip}>
                                        <div className={styles.marqueeWrap}>
                                            <div className={styles.marqueeTrack}>
                                                {Array.from({ length: 20 }).map((_, j) => (
                                                    <span key={j} className={styles.marqueeItem}>
                                                        {industry.name} <span className={styles.dot}>•&nbsp;</span>
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Desktop overlay */}
                                    {activeIndex === i && (
                                        <div className={styles.overlayLayer}>
                                            <span className={`${styles.bubble} ${styles.bubbleTop1}`} style={{ background: BUBBLE_COLORS[0] }}>{industry.bubbles[0]}</span>
                                            <span className={`${styles.bubble} ${styles.bubbleTop2}`} style={{ background: BUBBLE_COLORS[1] }}>{industry.bubbles[1]}</span>
                                            <span className={`${styles.bubble} ${styles.bubbleBottom1}`} style={{ background: BUBBLE_COLORS[2] }}>{industry.bubbles[2]}</span>
                                            <span className={`${styles.bubble} ${styles.bubbleBottom2}`} style={{ background: BUBBLE_COLORS[3] }}>{industry.bubbles[3]}</span>
                                            <div className={`${styles.mockupCard} ${styles.mockupCard1}`}>
                                                <img src={industry.images[0]} alt="" />
                                            </div>
                                            <div className={`${styles.mockupCard} ${styles.mockupCard2}`}>
                                                <img src={industry.images[1]} alt="" />
                                            </div>
                                        </div>
                                    )}
                                    {mobActiveIndex === i && (
                                        <div className={styles.mobPanel}>
                                            <div className={styles.mobBubbles}>
                                                {['-6deg', '4deg', '-3deg', '5deg'].map((rot, bi) => (
                                                    <div key={bi} className={styles.mobBubbleTilt} style={{ transform: `rotate(${rot})` }}>
                                                        <span className={styles.mobBubble} style={{ background: BUBBLE_COLORS[bi % BUBBLE_COLORS.length] }}>{industry.bubbles[bi]}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className={styles.mobImages}>
                                                {industry.images.map((src, ii) => (
                                                    <div key={ii} className={styles.mobImgCard}>
                                                        <img src={src} alt="" />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                        ))}
                            </div>
                </div>

                    <div className={styles.label}>
                        <div className={styles.labelLeft}>
                            <h1>Most brands look like their competitors. <span className={styles.Italic}>Yours won't.</span></h1>
                            <p>We design brand identities that create instant category ownership, so your customers know you before you say a word.</p>
                        </div>
                        <div className={styles.cta}>
                            <p>Want Results Like These? Let's Talk</p>
                            <svg width="41" height="41" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="1.00391" width="39" height="39" rx="19.5" fill="black" />
                                <path d="M15.2216 14.2589L26.755 14.2589L26.755 25.7924M25.9541 15.0598L14.2604 26.7535" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
            );
}
