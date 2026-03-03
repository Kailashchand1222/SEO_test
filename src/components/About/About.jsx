import React from "react";
import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      
      {/* SEO Optimized Section Title */}
      <h2 className={styles.title}>About Kailash Chand</h2>

      <div className={styles.content}>
        <ul className={styles.aboutItems}>
          
          {/* FRONTEND */}
          <li className={styles.aboutItem}>
            <img 
              src={getImageUrl("about/cursorIcon.png")} 
              alt="Frontend development icon" 
              loading="lazy"
            />

            <div className={styles.aboutItemText}>
              <img
                src={getImageUrl("about/frontendicon.jpg")}
                alt="Kailash Chand working on frontend development"
                className={styles.aboutImage}
                loading="lazy"
              />

              <h3>Frontend Development</h3>
              <p>
                I am a Frontend Developer from Kathmandu, Nepal focused on
                building responsive and user-friendly web interfaces using
                HTML, CSS, JavaScript, and React.js. I work on improving UI
                design, layout structure, and website performance to ensure
                smooth experiences across all devices. I continuously enhance
                my skills by building real-world projects and learning modern
                frontend technologies.
              </p>
            </div>
          </li>

          {/* BACKEND */}
          <li className={styles.aboutItem}>
            <img 
              src={getImageUrl("about/serverIcon.png")} 
              alt="Backend development server icon" 
              loading="lazy"
            />

            <div className={styles.aboutItemText}>
              <img
                src={getImageUrl("about/backend.webp")}
                alt="Kailash Chand learning backend development"
                className={styles.aboutImage}
                loading="lazy"
              />

              <h3>Backend Development</h3>
              <p>
                I am learning Backend Development to understand how servers,
                databases, and APIs work together. I use Node.js and Express.js
                to build RESTful APIs and manage data efficiently. My goal is
                to create secure, scalable, and optimized backend systems that
                support modern web applications.
              </p>
            </div>
          </li>

          {/* GAME DEVELOPMENT */}
          <li className={styles.aboutItem}>
            <img 
              src={getImageUrl("about/cursorIcon.png")} 
              alt="Game development icon" 
              loading="lazy"
            />

            <div className={styles.aboutItemText}>
              <img
                src={getImageUrl("about/project.webp")}
                alt="Kailash Chand building a Pygame project"
                className={styles.aboutImage}
                loading="lazy"
              />

              <h3>Game Development with Pygame</h3>
              <p>
                I am a passionate beginner in game development using Pygame.
                I build 2D games while learning game loops, collision detection,
                sprite handling, animations, and physics. I enjoy creating
                interactive gameplay experiences and expanding my programming
                skills through game development projects.
              </p>
            </div>
          </li>

        </ul>
      </div>
    </section>
  );
};