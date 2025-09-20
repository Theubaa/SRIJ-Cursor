import React from 'react';
import Button from '../components/Button';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Your Path to Success Starts Here</h1>
            <p className="hero-subtitle">Srijan Academy: Where Futures Are Built</p>
            <p className="hero-description">
              Join us at Srijan Academy and unlock your potential with our comprehensive educational programs designed for students from Classes 3-12.
            </p>
            <div className="hero-buttons">
              <Button href="/admissions" variant="primary">
                Enroll Now
              </Button>
              <Button href="/about" variant="secondary">
                Learn More
              </Button>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-placeholder">
              <i className="fas fa-users"></i>
              <p>Students Learning Together</p>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="welcome">
        <div className="container">
          <div className="section-header">
            <h2>Welcome to Srijan Academy</h2>
            <p className="section-subtitle">Empowering students to achieve their dreams through quality education</p>
          </div>
          <div className="welcome-content">
            <p>
              At Srijan Academy, we believe that every student has the potential to excel. Located in the heart of Balconagar, Korba, Chhattisgarh, we provide a nurturing environment where students can grow academically and personally. Our experienced faculty and modern teaching methods ensure that each student receives the attention and guidance they need to succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Srijan Academy?</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chalkboard-teacher"></i>
              </div>
              <h3>Experienced Faculty</h3>
              <p>Our dedicated teachers bring years of experience and passion for education to help students excel.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3>Interactive Learning</h3>
              <p>We use modern teaching methods and interactive sessions to make learning engaging and effective.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-building"></i>
              </div>
              <h3>Modern Infrastructure</h3>
              <p>Well-equipped classrooms and facilities provide the perfect environment for learning and growth.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-trophy"></i>
              </div>
              <h3>Proven Results</h3>
              <p>Our students consistently achieve excellent results and secure admissions to top institutions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Overview */}
      <section className="courses-overview">
        <div className="container">
          <div className="section-header">
            <h2>Our Courses</h2>
            <p className="section-subtitle">Comprehensive educational programs for all levels</p>
          </div>
          <div className="courses-grid">
            <div className="course-card">
              <div className="course-icon">
                <i className="fas fa-child"></i>
              </div>
              <h3>Classes 3-8</h3>
              <p>Foundation building with all core subjects</p>
              <ul>
                <li>Mathematics</li>
                <li>Science</li>
                <li>English</li>
                <li>Social Studies</li>
              </ul>
            </div>
            <div className="course-card">
              <div className="course-icon">
                <i className="fas fa-book"></i>
              </div>
              <h3>Classes 9-10</h3>
              <p>All subjects with board exam preparation</p>
              <ul>
                <li>Mathematics</li>
                <li>Science (Physics, Chemistry, Biology)</li>
                <li>English</li>
                <li>Social Science</li>
              </ul>
            </div>
            <div className="course-card">
              <div className="course-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>Classes 11-12</h3>
              <p>Specialized subjects for higher studies</p>
              <ul>
                <li>Accountancy</li>
                <li>Business Studies</li>
                <li>Economics</li>
                <li>Mathematics</li>
              </ul>
            </div>
          </div>
          <div className="courses-cta">
            <Button href="/courses" variant="primary">
              View All Courses
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>What Our Students Say</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "Srijan Academy has transformed my learning experience. The teachers are amazing and the interactive sessions make complex topics easy to understand."
                </p>
              </div>
              <div className="testimonial-author">
                <h4>Priya Sharma</h4>
                <span>Class 12 Student</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "The personalized attention and modern teaching methods helped my daughter improve significantly. Highly recommended!"
                </p>
              </div>
              <div className="testimonial-author">
                <h4>Mrs. Rajesh Kumar</h4>
                <span>Parent</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "The academy's focus on practical learning and regular assessments prepared me well for my board exams. Thank you Srijan Academy!"
                </p>
              </div>
              <div className="testimonial-author">
                <h4>Amit Verma</h4>
                <span>Class 10 Graduate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Journey?</h2>
            <p>Get a free demo class and experience the Srijan Academy difference</p>
            <div className="cta-buttons">
              <Button href="/contact" variant="primary">
                Get Free Demo Class
              </Button>
              <Button href="/contact" variant="outline">
                Contact Us Today
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
