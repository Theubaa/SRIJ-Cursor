import React, { useState } from 'react';
import Button from '../components/Button';

const Admissions = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    class: '',
    parentName: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
    terms: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('Thank you! Your inquiry has been submitted successfully. We will contact you soon.');
      setFormData({
        studentName: '',
        class: '',
        parentName: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
        terms: false
      });
    }, 2000);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Admissions</h1>
          <p>Start your journey to academic excellence with Srijan Academy</p>
        </div>
      </section>

      {/* Admission Process */}
      <section className="admission-process">
        <div className="container">
          <div className="section-header">
            <h2>Admission Process</h2>
            <p className="section-subtitle">Simple steps to join our academy</p>
          </div>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Inquiry & Visit</h3>
                <p>Contact us or visit our academy to learn more about our programs and facilities.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Application Form</h3>
                <p>Fill out the admission form with required details and submit necessary documents.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Assessment</h3>
                <p>Students may be required to take a basic assessment to determine their current level.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Admission Confirmation</h3>
                <p>Upon successful completion, receive admission confirmation and fee payment details.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="eligibility-criteria">
        <div className="container">
          <div className="section-header">
            <h2>Eligibility Criteria</h2>
            <p className="section-subtitle">Requirements for admission to different classes</p>
          </div>
          <div className="criteria-grid">
            <div className="criteria-card">
              <div className="criteria-icon">
                <i className="fas fa-child"></i>
              </div>
              <h3>Classes 3-8</h3>
              <ul>
                <li>Age-appropriate for the class</li>
                <li>Previous academic records</li>
                <li>Basic reading and writing skills</li>
                <li>Parent/Guardian consent</li>
              </ul>
            </div>
            <div className="criteria-card">
              <div className="criteria-icon">
                <i className="fas fa-book"></i>
              </div>
              <h3>Classes 9-10</h3>
              <ul>
                <li>Successful completion of Class 8</li>
                <li>Good academic standing</li>
                <li>Commitment to regular attendance</li>
                <li>Parent/Guardian consent</li>
              </ul>
            </div>
            <div className="criteria-card">
              <div className="criteria-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>Classes 11-12</h3>
              <ul>
                <li>Successful completion of Class 10</li>
                <li>Minimum 60% in Class 10</li>
                <li>Subject-specific requirements</li>
                <li>Personal interview (if required)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="required-documents">
        <div className="container">
          <div className="section-header">
            <h2>Required Documents</h2>
            <p className="section-subtitle">Please prepare the following documents for admission</p>
          </div>
          <div className="documents-grid">
            <div className="document-category">
              <h3>Academic Documents</h3>
              <ul>
                <li><i className="fas fa-file-alt"></i> Previous year's mark sheet</li>
                <li><i className="fas fa-certificate"></i> Transfer certificate (if applicable)</li>
                <li><i className="fas fa-id-card"></i> Birth certificate</li>
                <li><i className="fas fa-photo-video"></i> Recent passport size photographs (4 copies)</li>
              </ul>
            </div>
            <div className="document-category">
              <h3>Personal Documents</h3>
              <ul>
                <li><i className="fas fa-id-card"></i> Aadhaar card (student & parent)</li>
                <li><i className="fas fa-home"></i> Address proof</li>
                <li><i className="fas fa-phone"></i> Contact information</li>
                <li><i className="fas fa-envelope"></i> Email address</li>
              </ul>
            </div>
            <div className="document-category">
              <h3>Additional Documents</h3>
              <ul>
                <li><i className="fas fa-file-medical"></i> Medical certificate (if required)</li>
                <li><i className="fas fa-handshake"></i> Parent/Guardian ID proof</li>
                <li><i className="fas fa-signature"></i> Undertaking form</li>
                <li><i className="fas fa-money-bill"></i> Fee payment receipt</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="fee-structure">
        <div className="container">
          <div className="section-header">
            <h2>Fee Structure</h2>
            <p className="section-subtitle">Transparent and affordable fee structure</p>
          </div>
          <div className="fee-note">
            <div className="fee-notice">
              <i className="fas fa-info-circle"></i>
              <p>For detailed fee structure and payment options, please contact us directly. We offer flexible payment plans and scholarships for deserving students.</p>
            </div>
          </div>
          <div className="fee-cards">
            <div className="fee-card">
              <h3>Classes 3-8</h3>
              <div className="fee-amount">
                <span className="currency">₹</span>
                <span className="amount">Contact for Details</span>
              </div>
              <ul>
                <li>Monthly tuition fee</li>
                <li>Study material included</li>
                <li>Regular assessments</li>
                <li>Parent-teacher meetings</li>
              </ul>
            </div>
            <div className="fee-card">
              <h3>Classes 9-10</h3>
              <div className="fee-amount">
                <span className="currency">₹</span>
                <span className="amount">Contact for Details</span>
              </div>
              <ul>
                <li>Monthly tuition fee</li>
                <li>Board exam preparation</li>
                <li>Mock tests included</li>
                <li>Study material provided</li>
              </ul>
            </div>
            <div className="fee-card">
              <h3>Classes 11-12</h3>
              <div className="fee-amount">
                <span className="currency">₹</span>
                <span className="amount">Contact for Details</span>
              </div>
              <ul>
                <li>Subject-specific fees</li>
                <li>Competitive exam prep</li>
                <li>Career guidance</li>
                <li>Expert faculty</li>
              </ul>
            </div>
          </div>
          <div className="fee-cta">
            <Button href="/contact" variant="primary">Contact for Fee Details</Button>
          </div>
        </div>
      </section>

      {/* Online Inquiry Form */}
      <section className="inquiry-form-section">
        <div className="container">
          <div className="section-header">
            <h2>Online Inquiry Form</h2>
            <p className="section-subtitle">Submit your admission inquiry online</p>
          </div>
          <div className="form-container">
            <form onSubmit={handleSubmit} className="inquiry-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="studentName">Student Name *</label>
                  <input
                    type="text"
                    id="studentName"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="class">Class *</label>
                  <select
                    id="class"
                    name="class"
                    value={formData.class}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Class</option>
                    <option value="3">Class 3</option>
                    <option value="4">Class 4</option>
                    <option value="5">Class 5</option>
                    <option value="6">Class 6</option>
                    <option value="7">Class 7</option>
                    <option value="8">Class 8</option>
                    <option value="9">Class 9</option>
                    <option value="10">Class 10</option>
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="parentName">Parent/Guardian Name *</label>
                  <input
                    type="text"
                    id="parentName"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject Interest (for Class 11-12)</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Subject</option>
                    <option value="accountancy">Accountancy</option>
                    <option value="business-studies">Business Studies</option>
                    <option value="economics">Economics</option>
                    <option value="mathematics">Mathematics</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message/Additional Information</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your educational goals and any specific requirements..."
                />
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleInputChange}
                    required
                  />
                  <span className="checkmark"></span>
                  I agree to the terms and conditions and privacy policy
                </label>
              </div>
              <div className="form-submit">
                <Button 
                  type="submit" 
                  variant="primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                </Button>
              </div>
              {submitMessage && (
                <div className="submit-message success">
                  {submitMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="important-dates">
        <div className="container">
          <div className="section-header">
            <h2>Important Dates</h2>
            <p className="section-subtitle">Key dates for the academic year</p>
          </div>
          <div className="dates-grid">
            <div className="date-card">
              <div className="date-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <h3>Admission Open</h3>
              <p>March 1, 2024</p>
            </div>
            <div className="date-card">
              <div className="date-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Last Date for Application</h3>
              <p>May 31, 2024</p>
            </div>
            <div className="date-card">
              <div className="date-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>Academic Year Starts</h3>
              <p>June 1, 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Join Srijan Academy?</h2>
            <p>Take the first step towards your academic success today</p>
            <div className="cta-buttons">
              <Button href="/contact" variant="primary">Contact Us Now</Button>
              <a href="tel:8252184647" className="btn btn-outline">Call: 8252184647</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
