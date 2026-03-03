import React from "react";
import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container} id="home">
      <div className={styles.content}>
        
        {/* MAIN SEO HEADING (ONLY ONE H1 ON SITE) */}
        <h1 className={styles.title}>
          Kailash Chand – Frontend & Backend Developer in Kathmandu, Nepal
        </h1>

        {/* SEO Optimized Description */}
        <p className={styles.description}>
          I am a Frontend and Backend Developer based in Kathmandu, Nepal,
          currently pursuing a Bachelor in Computer Engineering at Himalaya
          College of Engineering (Tribhuvan University). I specialize in
          building responsive web applications using React, JavaScript,
          Node.js, and modern web technologies. I am passionate about web
          development, game development, and continuously learning to build
          innovative and scalable solutions.
        </p>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.contactBtn}
          aria-label="View Kailash Chand Resume"
        >
          View Resume
        </a>
      </div>

      {/* Profile Image */}
      <img
        src={getImageUrl("hero/kailash.png")}
        alt="Kailash Chand - Frontend and Backend Developer from Kathmandu Nepal"
        className={styles.heroImg}
        loading="lazy"
      />

      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};