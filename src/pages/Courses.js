import React from 'react';
import Button from '../components/Button';

const Courses = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Our Courses</h1>
          <p>Comprehensive educational programs designed for every student's success</p>
        </div>
      </section>

      {/* Course Categories */}
      <section className="course-categories">
        <div className="container">
          <div className="section-header">
            <h2>Choose Your Path to Success</h2>
            <p className="section-subtitle">We offer specialized courses for different age groups and academic levels</p>
          </div>
          
          {/* Classes 3-8 */}
          <div className="course-section">
            <div className="course-section-header">
              <div className="course-icon-large">
                <i className="fas fa-child"></i>
              </div>
              <div className="course-section-info">
                <h3>Classes 3-8: Foundation Building</h3>
                <p>Building strong academic foundations with interactive learning and personalized attention</p>
              </div>
            </div>
            <div className="course-details">
              <div className="subjects-grid">
                <div className="subject-card">
                  <i className="fas fa-calculator"></i>
                  <h4>Mathematics</h4>
                  <p>Building numerical skills and problem-solving abilities</p>
                </div>
                <div className="subject-card">
                  <i className="fas fa-flask"></i>
                  <h4>Science</h4>
                  <p>Exploring the world through hands-on experiments</p>
                </div>
                <div className="subject-card">
                  <i className="fas fa-book"></i>
                  <h4>English</h4>
                  <p>Developing language skills and communication</p>
                </div>
                <div className="subject-card">
                  <i className="fas fa-globe"></i>
                  <h4>Social Studies</h4>
                  <p>Understanding society, history, and geography</p>
                </div>
              </div>
              <div className="course-features">
                <h4>Course Features:</h4>
                <ul>
                  <li><i className="fas fa-check"></i> Interactive Learning Methods</li>
                  <li><i className="fas fa-check"></i> Regular Assessments</li>
                  <li><i className="fas fa-check"></i> Doubt-Solving Sessions</li>
                  <li><i className="fas fa-check"></i> Study Material Provided</li>
                  <li><i className="fas fa-check"></i> Parent-Teacher Meetings</li>
                </ul>
              </div>
              <div className="course-cta">
                <Button href="/admissions" variant="primary">Enroll Now</Button>
                <Button href="/contact" variant="outline">Get More Info</Button>
              </div>
            </div>
          </div>

          {/* Classes 9-10 */}
          <div className="course-section">
            <div className="course-section-header">
              <div className="course-icon-large">
                <i className="fas fa-book"></i>
              </div>
              <div className="course-section-info">
                <h3>Classes 9-10: Board Exam Preparation</h3>
                <p>Comprehensive preparation for board exams with all subjects and specialized coaching</p>
              </div>
            </div>
            <div className="course-details">
              <div className="subjects-grid">
                <div className="subject-card">
                  <i className="fas fa-calculator"></i>
                  <h4>Mathematics</h4>
                  <p>Advanced problem-solving and board exam strategies</p>
                </div>
                <div className="subject-card">
                  <i className="fas fa-atom"></i>
                  <h4>Physics</h4>
                  <p>Understanding laws of nature and practical applications</p>
                </div>
                <div className="subject-card">
                  <i className="fas fa-flask"></i>
                  <h4>Chemistry</h4>
                  <p>Exploring chemical reactions and laboratory work</p>
                </div>
                <div className="subject-card">
                  <i className="fas fa-dna"></i>
                  <h4>Biology</h4>
                  <p>Studying life sciences and living organisms</p>
                </div>
                <div className="subject-card">
                  <i className="fas fa-book"></i>
                  <h4>English</h4>
                  <p>Literature, grammar, and communication skills</p>
                </div>
                <div className="subject-card">
                  <i className="fas fa-globe"></i>
                  <h4>Social Science</h4>
                  <p>History, Geography, Civics, and Economics</p>
                </div>
              </div>
              <div className="course-features">
                <h4>Course Features:</h4>
                <ul>
                  <li><i className="fas fa-check"></i> Board Exam Focused Curriculum</li>
                  <li><i className="fas fa-check"></i> Regular Mock Tests</li>
                  <li><i className="fas fa-check"></i> Sample Paper Practice</li>
                  <li><i className="fas fa-check"></i> Doubt-Solving Sessions</li>
                  <li><i className="fas fa-check"></i> Performance Tracking</li>
                  <li><i className="fas fa-check"></i> Study Material & Notes</li>
                </ul>
              </div>
              <div className="course-cta">
                <Button href="/admissions" variant="primary">Enroll Now</Button>
                <Button href="/contact" variant="outline">Get More Info</Button>
              </div>
            </div>
          </div>

          {/* Classes 11-12 */}
          <div className="course-section">
            <div className="course-section-header">
              <div className="course-icon-large">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div className="course-section-info">
                <h3>Classes 11-12: Specialized Subjects</h3>
                <p>Advanced studies in specialized subjects preparing students for higher education and careers</p>
              </div>
            </div>
            <div className="course-details">
              <div className="subjects-grid">
                <div className="subject-card featured">
                  <i className="fas fa-calculator"></i>
                  <h4>Accountancy</h4>
                  <p>Financial accounting, cost accounting, and management accounting</p>
                  <span className="featured-badge">Most Popular</span>
                </div>
                <div className="subject-card featured">
                  <i className="fas fa-briefcase"></i>
                  <h4>Business Studies</h4>
                  <p>Business principles, management, and entrepreneurship</p>
                  <span className="featured-badge">High Demand</span>
                </div>
                <div className="subject-card featured">
                  <i className="fas fa-chart-line"></i>
                  <h4>Economics</h4>
                  <p>Microeconomics, macroeconomics, and economic theory</p>
                  <span className="featured-badge">Career Focused</span>
                </div>
                <div className="subject-card">
                  <i className="fas fa-calculator"></i>
                  <h4>Mathematics</h4>
                  <p>Advanced mathematics for competitive exams</p>
                </div>
              </div>
              <div className="course-features">
                <h4>Course Features:</h4>
                <ul>
                  <li><i className="fas fa-check"></i> Specialized Subject Focus</li>
                  <li><i className="fas fa-check"></i> Competitive Exam Preparation</li>
                  <li><i className="fas fa-check"></i> Career Guidance</li>
                  <li><i className="fas fa-check"></i> Industry-Relevant Curriculum</li>
                  <li><i className="fas fa-check"></i> Expert Faculty</li>
                  <li><i className="fas fa-check"></i> Practical Applications</li>
                  <li><i className="fas fa-check"></i> University Preparation</li>
                </ul>
              </div>
              <div className="course-cta">
                <Button href="/admissions" variant="primary">Enroll Now</Button>
                <Button href="/contact" variant="outline">Get More Info</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Courses */}
      <section className="why-our-courses">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Our Courses?</h2>
            <p className="section-subtitle">What makes our educational programs stand out</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Small Class Sizes</h3>
              <p>Limited class sizes ensure personalized attention and better learning outcomes for every student.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chalkboard-teacher"></i>
              </div>
              <h3>Expert Faculty</h3>
              <p>Our experienced teachers are subject matter experts with years of teaching experience.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-book-open"></i>
              </div>
              <h3>Comprehensive Study Material</h3>
              <p>Well-researched study materials, notes, and practice papers provided to all students.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chart-bar"></i>
              </div>
              <h3>Regular Assessments</h3>
              <p>Continuous evaluation through tests and assignments to track progress and improvement.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-question-circle"></i>
              </div>
              <h3>Doubt-Solving Sessions</h3>
              <p>Dedicated time for clearing doubts and providing additional support to students.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-trophy"></i>
              </div>
              <h3>Proven Track Record</h3>
              <p>Consistent excellent results with students achieving top ranks in board exams.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Schedule */}
      <section className="course-schedule">
        <div className="container">
          <div className="section-header">
            <h2>Course Schedule</h2>
            <p className="section-subtitle">Flexible timing options to suit your needs</p>
          </div>
          <div className="schedule-grid">
            <div className="schedule-card">
              <h3>Morning Batch</h3>
              <div className="schedule-time">
                <i className="fas fa-clock"></i>
                <span>6:00 AM - 8:00 AM</span>
              </div>
              <p>Perfect for students who prefer early morning studies</p>
            </div>
            <div className="schedule-card">
              <h3>Afternoon Batch</h3>
              <div className="schedule-time">
                <i className="fas fa-clock"></i>
                <span>2:00 PM - 4:00 PM</span>
              </div>
              <p>Ideal for students after school hours</p>
            </div>
            <div className="schedule-card">
              <h3>Evening Batch</h3>
              <div className="schedule-time">
                <i className="fas fa-clock"></i>
                <span>5:00 PM - 7:00 PM</span>
              </div>
              <p>Convenient for working parents and students</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Educational Journey?</h2>
            <p>Join Srijan Academy and unlock your potential with our comprehensive courses</p>
            <div className="cta-buttons">
              <Button href="/admissions" variant="primary">Apply Now</Button>
              <Button href="/contact" variant="outline">Contact Us</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
