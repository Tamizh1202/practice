"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./cards.module.css";
import mobImg from "./mobImg.png"
const gradient1 = "radial-gradient(circle at 19% 30%, #000 62%, #060102 58%, #fd7298 114%)";
const gradient2 = "radial-gradient(circle at -19% -30%, rgb(0, 0, 0) 53%, rgb(6, 1, 2) -24%, rgb(6, 65, 2) 114%)";
const gradient3 = "radial-gradient(circle at 19% 30%, rgb(0, 0, 0) 53%, rgb(6, 1, 2) -24%, #FCB600 114%)";
const gradient4 = "radial-gradient(circle at 19% 30%, rgb(0, 0, 0) 53%, rgb(6, 1, 2) -24%, #123d99 114%)";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    id: "branding",
    label: "Branding",
    bg: gradient1,
    services: [
      { title: "Brand Identity", sub: "Brand mark, style guide, fonts" },
      { title: "Logo Design", sub: "For brand recognition" },
      { title: "Packaging Design", sub: "Labels, boxes, packets" },
      { title: "Pitch Deck", sub: "Investor slide, company profile" },
      { title: "Rebranding", sub: "Total brand overhaul" },
    ],
    desc: "Build a strong, recognizable identity that sets your business apart in a competitive market. We craft cohesive brand systems that communicate trust, clarity, and long-term value.",
  },
  {
    id: "design",
    label: "Design",
    bg: gradient2,
    services: [
      { title: "UI / UX Design", sub: "Mobile & web interfaces" },
      { title: "Website Design", sub: "Responsive, layouts, interactions" },
      { title: "Website Redesign", sub: "Fresh digital presence" },
      { title: "Graphic Design", sub: "Illustrations, print, marketing assets" },
      { title: "Motion Design", sub: "Reels, explainers & animation" },
    ],
    desc: "Build a strong, recognizable identity that sets your business apart in a competitive market. We craft cohesive brand systems that communicate trust, clarity, and long-term value.",
  },
  {
    id: "development",
    label: "Development",
    bg: gradient3,
    services: [
      { title: "Web Development", sub: "Frontend & backend" },
      { title: "Landing Pages", sub: "High-conversion layouts" },
      { title: "E-commerce Websites", sub: "Seamless shopping experience" },
      { title: "Corporate Website", sub: "Multi-page information hubs" },
    ],
    desc: "Build a strong, recognizable identity that sets your business apart in a competitive market. We craft cohesive brand systems that communicate trust, clarity, and long-term value.",
  },
  {
    id: "ai",
    label: "Ai",
    bg: gradient4,
    services: [
      { title: "AI Chatbots", sub: "Custom trained assistants" },
      { title: "Automation Flows", sub: "Save time, reduce errors" },
      { title: "AI Content Systems", sub: "Scale your output" },
      { title: "AI Integration", sub: "Plug into your stack" },
    ],
    desc: "Build a strong, recognizable identity that sets your business apart in a competitive market. We craft cohesive brand systems that communicate trust, clarity, and long-term value.",
  },
];

const maxServices = Math.max(...sections.map((s) => s.services.length));
const STEP = 100;

export default function ServicesSection() {
  const containerRef = useRef(null);
  const bgRefs = useRef([]);
  const listRef = useRef(null);
  const tabsRef = useRef([]);
  const descRef = useRef(null);
  const activeIndex = useRef(-1);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const sectionH = window.innerHeight * (STEP / 100);

      bgRefs.current.forEach((el, i) => {
        gsap.set(el, { opacity: i === 0 ? 1 : 0, zIndex: i });
      });
      sections.forEach((_, i) => {
        if (i === 0) return;

        gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: () => `top+=${(i - 1) * sectionH + sectionH * 0.5} top`,
            end: () => `top+=${i * sectionH - sectionH * 0.2} top`,
            scrub: 1,
          },
        }).fromTo(bgRefs.current[i], { opacity: 0 }, { opacity: 1, ease: "none" });
      });

      sections.forEach((_, i) => {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: () => `top+=${i * sectionH} top`,
          end: () => `top+=${(i + 1) * sectionH} top`,
          onEnter: () => activateContent(i),
          onEnterBack: () => activateContent(i),
        });
      });

      function activateContent(index) {
        if (activeIndex.current === index) return;
        activeIndex.current = index;
        const isMobile = window.innerWidth <= 768;
        const isSmall = window.innerWidth <= 390;
        tabsRef.current.forEach((el, j) => {
          if (!el) return;
          gsap.to(el, {
            fontSize: j === index
              ? (isSmall ? "22px" : isMobile ? "32px" : "clamp(48px, 5vw, 64px)")
              : (isSmall ? "13px" : isMobile ? "16px" : "clamp(16px, 2.4vw, 35px)"),
            color: j === index ? "#ffffff" : "#4e4e4e",
            duration: 0.45,
            ease: "power2.out",
            overwrite: "auto",
          });
        });

        const sec = sections[index];

        gsap.killTweensOf(listRef.current);
        gsap.to(listRef.current, {
          opacity: 0,
          y: 8,
          duration: 0.2,
          ease: "power2.in",
          overwrite: "auto",
          onComplete: () => {
            if (activeIndex.current !== index) return;

            const items = listRef.current.querySelectorAll("li");
            items.forEach((li, idx) => {
              const svc = sec.services[idx];
              if (svc) {
                li.style.display = "flex";
                li.querySelector(`.${styles.num}`).textContent = `${idx + 1}.`;
                li.querySelector(`.${styles.title}`).textContent = svc.title;
                li.querySelector(`.${styles.sub}`).textContent = svc.sub;
              } else {
                li.style.display = "none";
              }
            });
            descRef.current.textContent = sec.desc;

            gsap.to(listRef.current, {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: "power2.out",
            });
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={styles.scrollContainer}
      style={{ height: `${sections.length * STEP + STEP}vh` }}
    >
      <div className={styles.sticky}>

        <div className={styles.bgStack}>
          {sections.map((sec, i) => (
            <div
              key={sec.id}
              ref={(el) => (bgRefs.current[i] = el)}
              className={styles.bgLayer}
              style={{ background: sec.bg }}
            />
          ))}
        </div>

        <div className={styles.inner}>
          <div className={styles.left}>

            <div className={styles.tabRow}>
              {sections.map((sec, i) => (
                <span
                  key={sec.id}
                  ref={(el) => (tabsRef.current[i] = el)}
                  className={styles.tab}
                  style={{
                    fontSize: i === 0 ? "clamp(32px, 5vw, 64px)" : "16px",
                    color: i === 0 ? "#ffffff" : "#4e4e4e",
                  }}
                >
                  {sec.label}
                </span>
              ))}
            </div>

            <ul ref={listRef} className={styles.list}>
              {Array.from({ length: maxServices }).map((_, idx) => {
                const svc = sections[0].services[idx];
                return (
                  <li
                    key={idx}
                    className={styles.item}
                    style={{ display: svc ? "flex" : "none" }}
                  >
                    <span className={styles.num}>{idx + 1}.</span>
                    <div className={styles.itemContent}>
                      <span className={styles.title}>{svc?.title ?? ""}</span>
                      <span className={styles.sub}>{svc?.sub ?? ""}</span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className={styles.footer}>
              <div className={styles.mobImg}>
                <Image
                  src={mobImg}
                  alt="mobileImage"
                  width={400}
                  height={400}
                />
              </div>
              <button className={styles.cta}>
                <span>Start a Project</span>
                <div className={styles.ctaIcon}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 13L13 3M13 3H5M13 3V11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </button>
              <p ref={descRef} className={styles.desc}>
                {sections[0].desc}
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}