import React, { useState } from 'react';
import Button from '../components/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('Thank you! Your message has been sent successfully. We will get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 2000);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with us for any inquiries or to schedule a visit</p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h3>Address</h3>
              <p>
                Above Chhattisgarh Rajya Gramin Bank<br />
                Balconagar, Korba<br />
                Chhattisgarh, India
              </p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-phone"></i>
              </div>
              <h3>Phone</h3>
              <p><a href="tel:8252184647">+91 8252184647</a></p>
              <p>Available: 9:00 AM - 6:00 PM</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h3>Email</h3>
              <p><a href="mailto:info@srijanacademy.com">info@srijanacademy.com</a></p>
              <p>We'll respond within 24 hours</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Office Hours</h3>
              <p>
                Monday - Friday: 9:00 AM - 6:00 PM<br />
                Saturday: 9:00 AM - 2:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="contact-form-map">
        <div className="container">
          <div className="contact-content">
            <div className="contact-form-section">
              <h2>Send us a Message</h2>
              <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Subject</option>
                      <option value="admission">Admission Inquiry</option>
                      <option value="course">Course Information</option>
                      <option value="fee">Fee Structure</option>
                      <option value="visit">Schedule a Visit</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Please describe your inquiry in detail..."
                  />
                </div>
                <div className="form-submit">
                  <Button 
                    type="submit" 
                    variant="primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
                {submitMessage && (
                  <div className="submit-message success">
                    {submitMessage}
                  </div>
                )}
              </form>
            </div>
            <div className="map-section">
              <h2>Find Us</h2>
              <div className="map-container">
                <div className="map-placeholder">
                  <i className="fas fa-map-marked-alt"></i>
                  <h3>Google Map</h3>
                  <p>
                    Above Chhattisgarh Rajya Gramin Bank<br />
                    Balconagar, Korba, Chhattisgarh
                  </p>
                  <a 
                    href="https://maps.google.com/?q=Balconagar,Korba,Chhattisgarh" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
              <div className="map-info">
                <h3>How to Reach Us</h3>
                <ul>
                  <li><i className="fas fa-bus"></i> Nearest Bus Stop: Balconagar Bus Stand (2 minutes walk)</li>
                  <li><i className="fas fa-train"></i> Nearest Railway Station: Korba Railway Station (15 minutes drive)</li>
                  <li><i className="fas fa-plane"></i> Nearest Airport: Raipur Airport (3 hours drive)</li>
                  <li><i className="fas fa-car"></i> Parking: Available in front of the academy</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="quick-contact">
        <div className="container">
          <div className="section-header">
            <h2>Quick Contact Options</h2>
            <p className="section-subtitle">Choose the most convenient way to reach us</p>
          </div>
          <div className="quick-contact-grid">
            <div className="quick-contact-card">
              <div className="quick-contact-icon">
                <i className="fas fa-phone"></i>
              </div>
              <h3>Call Us</h3>
              <p>Speak directly with our admission counselor</p>
              <a href="tel:8252184647" className="btn btn-primary">Call Now</a>
            </div>
            <div className="quick-contact-card">
              <div className="quick-contact-icon">
                <i className="fab fa-whatsapp"></i>
              </div>
              <h3>WhatsApp</h3>
              <p>Send us a message on WhatsApp</p>
              <a href="https://wa.me/918252184647" target="_blank" rel="noopener noreferrer" className="btn btn-primary">WhatsApp</a>
            </div>
            <div className="quick-contact-card">
              <div className="quick-contact-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <h3>Schedule Visit</h3>
              <p>Book an appointment to visit our academy</p>
              <Button href="#contact-form" variant="outline">Book Visit</Button>
            </div>
            <div className="quick-contact-card">
              <div className="quick-contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h3>Email Us</h3>
              <p>Send us an email with your inquiry</p>
              <a href="mailto:info@srijanacademy.com" className="btn btn-outline">Send Email</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p className="section-subtitle">Find answers to common questions about our academy</p>
          </div>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What are the admission requirements?</h3>
              <p>Admission requirements vary by class level. Generally, we require previous academic records, age-appropriate enrollment, and parent/guardian consent. For detailed requirements, please visit our Admissions page.</p>
            </div>
            <div className="faq-item">
              <h3>What subjects are offered for Class 11-12?</h3>
              <p>We offer specialized subjects including Accountancy, Business Studies, Economics, and Mathematics for Classes 11-12. These subjects are designed to prepare students for higher education and competitive exams.</p>
            </div>
            <div className="faq-item">
              <h3>What are the class timings?</h3>
              <p>We offer flexible timing options including morning (6:00-8:00 AM), afternoon (2:00-4:00 PM), and evening (5:00-7:00 PM) batches to accommodate different schedules.</p>
            </div>
            <div className="faq-item">
              <h3>Is study material provided?</h3>
              <p>Yes, we provide comprehensive study materials, notes, and practice papers for all courses. The study material is regularly updated to align with the latest curriculum and exam patterns.</p>
            </div>
            <div className="faq-item">
              <h3>How can I schedule a visit?</h3>
              <p>You can schedule a visit by calling us at 8252184647, filling out the contact form, or sending us a WhatsApp message. We'll arrange a convenient time for you to visit our facilities.</p>
            </div>
            <div className="faq-item">
              <h3>What is the fee structure?</h3>
              <p>Our fee structure varies by class level and includes monthly tuition fees, study materials, and regular assessments. For detailed fee information, please contact us directly as we offer flexible payment plans.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Educational Journey?</h2>
            <p>Contact us today to learn more about our programs and how we can help you achieve your academic goals</p>
            <div className="cta-buttons">
              <Button href="/admissions" variant="primary">Apply Now</Button>
              <a href="tel:8252184647" className="btn btn-outline">Call: 8252184647</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
