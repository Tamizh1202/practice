"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import green from "./green.png";
import yellow from "./yellow.png";
import styles from "./green.module.css";

const cells = [
    { src: green,  alt: "green",  title: "User Research First",      desc: "We define user flows, information architecture, and core interactions before visual design." },
    { src: yellow, alt: "yellow", title: "Design Systems Thinking",  desc: "We define user flows, information architecture, and core interactions before visual design." },
    { src: green,  alt: "green",  title: "Component-Led Build",      desc: "We define user flows, information architecture, and core interactions before visual design." },
    { src: yellow, alt: "yellow", title: "Iterative Delivery",       desc: "We define user flows, information architecture, and core interactions before visual design." },
];

export default function Grid() {
    const [active, setActive] = useState(0);
    const carouselRef = useRef(null);
    const slideRefs = useRef([]);
    const pageCount = cells.length - 1;

    const goToPage = (index) => {
        const nextIndex = Math.max(0, Math.min(index, pageCount - 1));
        setActive(nextIndex);
        carouselRef.current?.scrollTo({
            left: slideRefs.current[nextIndex]?.offsetLeft ?? 0,
            behavior: "smooth",
        });
    };

    const onScroll = () => {
        const scrollLeft = carouselRef.current?.scrollLeft ?? 0;
        const nearest = slideRefs.current
            .slice(0, pageCount)
            .reduce((closest, slide, index) => {
                if (!slide) return closest;
                const distance = Math.abs(slide.offsetLeft - scrollLeft);
                return distance < closest.distance ? { index, distance } : closest;
            }, { index: 0, distance: Number.POSITIVE_INFINITY });

        setActive(nearest.index);
    };

    return (
        <div className={styles.main}>
            <div className={styles.mainContainer}>
                <div className={styles.head}>
                    <h1>Our approach to building <br />
                        <span className={styles.Italic}>scalable fintech experiences</span>
                    </h1>
                </div>

                {/* Desktop: all 4 in a row */}
                <div className={styles.content}>
                    {cells.map((c, i) => (
                        <div key={i} className={styles.cell}>
                            <Image src={c.src} alt={c.alt} width={120} height={120} className={styles.img} />
                            <h1>{c.title}</h1>
                            <p>{c.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Mobile: carousel */}
                <div
                    className={styles.carousel}
                >
                    <div className={styles.carouselViewport} ref={carouselRef} onScroll={onScroll}>
                        <div className={styles.carouselTrack}>
                            {cells.map((c, i) => (
                                <div
                                    key={i}
                                    className={styles.carouselSlide}
                                    ref={(el) => { slideRefs.current[i] = el; }}
                                >
                                    <Image src={c.src} alt={c.alt} width={120} height={120} className={styles.img} />
                                    <h1>{c.title}</h1>
                                    <p>{c.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.dots}>
                        {Array.from({ length: pageCount }).map((_, i) => (
                            <button
                                key={i}
                                className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
                                onClick={() => goToPage(i)}
                                aria-label={`Go to carousel page ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
