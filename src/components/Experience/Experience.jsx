import React from "react";
import styles from "./Experience.module.css";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageUrl } from "../../utils";

export const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      
      {/* SEO Optimized Title */}
      <h2 className={styles.title}>
        Technical Skills & Experience
      </h2>

      <div className={styles.content}>
        
        {/* SKILLS SECTION */}
        <div className={styles.skills}>
          {skills.map((skill, id) => {
            return (
              <div key={id} className={styles.skill}>
                <div className={styles.skillImageContainer}>
                  <img
                    src={getImageUrl(skill.imageSrc)}
                    alt={`${skill.title} technology skill`}
                    loading="lazy"
                  />
                </div>
                <p>{skill.title}</p>
              </div>
            );
          })}
        </div>

        {/* EXPERIENCE / EDUCATION SECTION */}
        <ul className={styles.history}>
          {history.map((historyItem, id) => {
            return (
              <li key={id} className={styles.historyItem}>
                <img
                  src={getImageUrl(historyItem.imageSrc)}
                  alt={`${historyItem.organisation} organization logo`}
                  loading="lazy"
                />

                <div className={styles.historyItemDetails}>
                  
                  {/* Organization Name */}
                  <h3>{historyItem.organisation}</h3>

                  {/* Experience Points */}
                  <ul>
                    {historyItem.experiences.map((experience, id) => {
                      return <li key={id}>{experience}</li>;
                    })}
                  </ul>

                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};