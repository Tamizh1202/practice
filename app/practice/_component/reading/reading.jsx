"use client";
import Image from "next/image";
import styles from "./reading.module.css";
import brand from "./brand.png";
import useEmblaCarousel from "embla-carousel-react";

export default function Reading() {
    const [emblaRef] = useEmblaCarousel({ loop: false, align: "start" });

    const cards = [
        { img: brand, time: "5 mins", title: "What Does a Brand Strategist Actually Do? (And Why Business Owners Need One)" },
        { img: brand, time: "5 mins", title: "What Does a Brand Strategist Actually Do? (And Why Business Owners Need One)" },
        { img: brand, time: "5 mins", title: "What Does a Brand Strategist Actually Do? (And Why Business Owners Need One)" },
    ];

    return (
        <>
            <div className={styles.main}>
                <div className={styles.mainContainer}>
                    <div className={styles.head}>
                        <h1>Ideas Worth <span className={styles.Italic}>Reading</span></h1>
                        <p>Perspectives on design, branding, and the craft of building great digital products.</p>
                    </div>
                    <div className={styles.body}>
                        {cards.map((card, i) => (
                            <div className={styles.content} key={i}>
                                <div className={styles.header}>
                                    <Image src={card.img} alt="brand" />
                                </div>
                                <p>{card.time}</p>
                                <div className={styles.foot}>
                                    <p>{card.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className={styles.emblaViewport} ref={emblaRef}>
                        <div className={styles.emblaContainer}>
                            {cards.map((card, i) => (
                                <div className={styles.emblaSlide} key={i}>
                                    <div className={styles.content}>
                                        <div className={styles.header}>
                                            <Image src={card.img} alt="brand" />
                                        </div>
                                        <div className={styles.mid}>
                                            <p className={styles.label}>Stategies</p>
                                            <p>{card.time}</p>
                                        </div>
                                        <p>{card.time}</p>
                                        <div className={styles.foot}>
                                            <p>{card.title}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}