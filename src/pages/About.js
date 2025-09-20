import React from 'react';
import Button from '../components/Button';

const About = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>About Srijan Academy</h1>
          <p>Discover our story, mission, and the dedicated team behind your success</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Srijan Academy was founded with a simple yet powerful vision: to provide quality education that transforms lives and builds futures. Located in the heart of Balconagar, Korba, Chhattisgarh, our academy has been a beacon of learning and growth for students from Classes 3-12.
              </p>
              <p>
                Since our establishment, we have been committed to creating an environment where every student can thrive. Our journey began with the belief that education is not just about academic excellence, but about nurturing well-rounded individuals who are prepared to face the challenges of tomorrow.
              </p>
              <p>
                Today, Srijan Academy stands as a testament to our unwavering dedication to student success. We have helped hundreds of students achieve their dreams and continue to be a trusted partner in their educational journey.
              </p>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                <i className="fas fa-school"></i>
                <p>Our Academy Building</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="mv-grid">
            <div className="mv-card">
              <div className="mv-icon">
                <i className="fas fa-bullseye"></i>
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide comprehensive, high-quality education that empowers students to achieve their full potential. We are committed to fostering critical thinking, creativity, and character development in every student who walks through our doors.
              </p>
            </div>
            <div className="mv-card">
              <div className="mv-icon">
                <i className="fas fa-eye"></i>
              </div>
              <h3>Our Vision</h3>
              <p>
                To be the leading educational institution in Korba, recognized for excellence in teaching, student achievement, and community impact. We envision a future where every student is equipped with the knowledge, skills, and values needed to succeed in life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="team">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Team</h2>
            <p className="section-subtitle">Dedicated professionals committed to your success</p>
          </div>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">
                  <i className="fas fa-user-tie"></i>
                </div>
              </div>
              <div className="member-info">
                <h3>Swarajkr Thakur</h3>
                <p className="position">Director & Founder</p>
                <p className="bio">
                  With over 15 years of experience in education, Swarajkr Thakur founded Srijan Academy with a vision to provide quality education to students in Korba. His passion for teaching and commitment to student success drives the academy's mission.
                </p>
                <div className="member-qualifications">
                  <span className="qualification">M.A. Education</span>
                  <span className="qualification">B.Ed</span>
                  <span className="qualification">15+ Years Experience</span>
                </div>
              </div>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">
                  <i className="fas fa-chalkboard-teacher"></i>
                </div>
              </div>
              <div className="member-info">
                <h3>Dr. Priya Sharma</h3>
                <p className="position">Senior Mathematics Teacher</p>
                <p className="bio">
                  Dr. Priya brings her expertise in mathematics and innovative teaching methods to help students master complex concepts. Her patient approach and clear explanations make mathematics accessible to all students.
                </p>
                <div className="member-qualifications">
                  <span className="qualification">Ph.D. Mathematics</span>
                  <span className="qualification">M.Sc Mathematics</span>
                  <span className="qualification">12+ Years Experience</span>
                </div>
              </div>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">
                  <i className="fas fa-atom"></i>
                </div>
              </div>
              <div className="member-info">
                <h3>Prof. Rajesh Kumar</h3>
                <p className="position">Science Department Head</p>
                <p className="bio">
                  Prof. Rajesh leads our science department with enthusiasm and expertise. His hands-on approach to teaching science makes complex concepts come alive for students.
                </p>
                <div className="member-qualifications">
                  <span className="qualification">M.Sc Physics</span>
                  <span className="qualification">B.Ed</span>
                  <span className="qualification">10+ Years Experience</span>
                </div>
              </div>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">
                  <i className="fas fa-book"></i>
                </div>
              </div>
              <div className="member-info">
                <h3>Ms. Anjali Verma</h3>
                <p className="position">English & Literature Teacher</p>
                <p className="bio">
                  Ms. Anjali's passion for literature and language helps students develop strong communication skills. Her creative teaching methods make English learning enjoyable and effective.
                </p>
                <div className="member-qualifications">
                  <span className="qualification">M.A. English Literature</span>
                  <span className="qualification">B.Ed</span>
                  <span className="qualification">8+ Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="infrastructure">
        <div className="container">
          <div className="section-header">
            <h2>Our Infrastructure</h2>
            <p className="section-subtitle">Modern facilities designed for optimal learning</p>
          </div>
          <div className="infrastructure-grid">
            <div className="facility-card">
              <div className="facility-image">
                <div className="image-placeholder">
                  <i className="fas fa-chalkboard"></i>
                </div>
              </div>
              <div className="facility-info">
                <h3>Modern Classrooms</h3>
                <p>Well-ventilated, spacious classrooms equipped with modern teaching aids, comfortable seating, and interactive whiteboards to enhance the learning experience.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <div className="image-placeholder">
                  <i className="fas fa-book-open"></i>
                </div>
              </div>
              <div className="facility-info">
                <h3>Library & Study Hall</h3>
                <p>A comprehensive library with a vast collection of books, reference materials, and a quiet study hall where students can focus on their studies.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <div className="image-placeholder">
                  <i className="fas fa-flask"></i>
                </div>
              </div>
              <div className="facility-info">
                <h3>Science Laboratory</h3>
                <p>Fully equipped science laboratory with modern equipment and safety measures, allowing students to conduct experiments and practical learning.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <div className="image-placeholder">
                  <i className="fas fa-desktop"></i>
                </div>
              </div>
              <div className="facility-info">
                <h3>Computer Lab</h3>
                <p>State-of-the-art computer laboratory with modern computers and educational software to support digital learning and computer education.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <div className="image-placeholder">
                  <i className="fas fa-users"></i>
                </div>
              </div>
              <div className="facility-info">
                <h3>Conference Room</h3>
                <p>Spacious conference room for parent-teacher meetings, seminars, and special events, fostering better communication and community engagement.</p>
              </div>
            </div>
            <div className="facility-card">
              <div className="facility-image">
                <div className="image-placeholder">
                  <i className="fas fa-parking"></i>
                </div>
              </div>
              <div className="facility-info">
                <h3>Parking & Security</h3>
                <p>Safe and secure parking facilities for students and parents, with 24/7 security to ensure a safe learning environment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values">
        <div className="container">
          <div className="section-header">
            <h2>Our Core Values</h2>
            <p className="section-subtitle">The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>Excellence</h3>
              <p>We strive for excellence in everything we do, from teaching to student support.</p>
            </div>
            <div className="value-item">
              <div className="value-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>Integrity</h3>
              <p>We maintain the highest standards of honesty and ethical behavior.</p>
            </div>
            <div className="value-item">
              <div className="value-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3>Innovation</h3>
              <p>We embrace new teaching methods and technologies to enhance learning.</p>
            </div>
            <div className="value-item">
              <div className="value-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Community</h3>
              <p>We foster a sense of community and belonging among students and staff.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Join Our Family?</h2>
            <p>Discover how Srijan Academy can help you achieve your educational goals</p>
            <div className="cta-buttons">
              <Button href="/admissions" variant="primary">
                Apply Now
              </Button>
              <Button href="/contact" variant="outline">
                Visit Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
