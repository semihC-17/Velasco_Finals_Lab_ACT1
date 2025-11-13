import React from 'react';
import myPhoto from '../image/hhh.jpg'; 

const About = () => {
  return (
    <section id="about" className="about" style={styles.aboutSection}>
      <div style={styles.container}>
        {/* Your picture */}
        <div style={styles.imageContainer}>
          <img
            src={myPhoto}
            alt="John Bernard L. Velasco"
            style={styles.image}
          />
        </div>

        {/* Your text */}
        <div style={styles.textContainer}>
          <h2 style={styles.heading}>About Me</h2>
          <p style={styles.text}>
            Hi, I'm <strong>John Bernard L. Velasco</strong>, a 3rd year Bachelor of Science
            in Computer Science student at Pamantasan ng Cabuyao.
          </p>
        </div>
      </div>
    </section>
  );
};

// Inline styles (optional: can move to CSS)
const styles = {
  aboutSection: {
    padding: '60px 10%',
    backgroundColor: '#fff',
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '40px',
  },
  imageContainer: {
    flex: '1 1 250px',
    display: 'flex',
    justifyContent: 'center',
  },
  image: {
    width: '220px',
    height: '220px',
    borderRadius: '50%',
    objectFit: 'cover',
    boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
    cursor: 'pointer',
  },
  textContainer: {
    flex: '1 1 400px',
  },
  heading: {
    fontSize: '2rem',
    color: '#273c75',
    marginBottom: '15px',
  },
  text: {
    fontSize: '1.1rem',
    color: '#333',
    lineHeight: '1.6',
  },
};

export default About;
