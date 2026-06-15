import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Mail, MapPin, Globe, Send, User, BookOpen, AlertCircle } from 'lucide-react';

export const Contact = () => {
  const { addNotification } = useApp();
  
  // Form values
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    subject: 'Project Feedback',
    message: ''
  });

  // Errors state
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formValues.name.trim()) tempErrors.name = 'Name is required.';
    if (!formValues.email.trim()) {
      tempErrors.email = 'Email is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formValues.email)) {
        tempErrors.email = 'Please enter a valid email address.';
      }
    }
    if (!formValues.message.trim()) {
      tempErrors.message = 'Message is required.';
    } else if (formValues.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long.';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      addNotification('Please correct the errors on the form.', 'warning');
      return;
    }

    setIsSubmitting(true);

    // Mock sending API delay
    setTimeout(() => {
      setIsSubmitting(false);
      addNotification('Message sent successfully! Thank you for your feedback.', 'success');
      // Reset form
      setFormValues({
        name: '',
        email: '',
        subject: 'Project Feedback',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '16px', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>Contact</h1>
        <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
          Have suggestions or questions? Get in touch with the development team.
        </p>
      </div>

      <div className="contact-layout">
        {/* Contact info panel */}
        <div className="contact-info-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ margin: 0, fontSize: '1.2rem', fontFamily: 'var(--font-display)' }}>Developer Info</h3>
            
            <div className="contact-method">
              <div className="contact-method-icon">
                <User size={18} />
              </div>
              <div className="contact-method-details">
                <h4>Lead Developer</h4>
                <p>Computer Science & Engineering Student</p>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-method-icon">
                <Mail size={18} />
              </div>
              <div className="contact-method-details">
                <h4>Email Contact</h4>
                <p>developer@university.edu</p>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-method-icon">
                <MapPin size={18} />
              </div>
              <div className="contact-method-details">
                <h4>Location</h4>
                <p>Department of Engineering, Campus Block A</p>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-method-icon">
                <Globe size={18} />
              </div>
              <div className="contact-method-details">
                <h4>Repository Link</h4>
                <p>github.com/developer/algoanalyzer-pro</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact form panel */}
        <div className="glass-panel" style={{ padding: '32px' }}>
          <h3 style={{ margin: '0 0 20px 0', fontSize: '1.30rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Send size={18} color="var(--primary)" /> Send Feedback Message
          </h3>

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="contact-layout">
              {/* Name */}
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formValues.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="John Doe"
                  disabled={isSubmitting}
                />
                {errors.name && (
                  <span className="form-error" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <AlertCircle size={12} /> {errors.name}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formValues.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="john@example.com"
                  disabled={isSubmitting}
                />
                {errors.email && (
                  <span className="form-error" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <AlertCircle size={12} /> {errors.email}
                  </span>
                )}
              </div>
            </div>

            {/* Subject */}
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <select
                id="subject"
                name="subject"
                value={formValues.subject}
                onChange={handleChange}
                className="form-input"
                disabled={isSubmitting}
              >
                <option value="Project Feedback">Project Feedback</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Feature Request">Feature Request</option>
                <option value="General Question">General Inquiry</option>
              </select>
            </div>

            {/* Message */}
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formValues.message}
                onChange={handleChange}
                className="form-input"
                placeholder="Write your feedback details here..."
                rows="5"
                disabled={isSubmitting}
                style={{ resize: 'vertical', minHeight: '100px', fontFamily: 'var(--font-sans)' }}
              ></textarea>
              {errors.message && (
                <span className="form-error" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <AlertCircle size={12} /> {errors.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary btn-glow"
              disabled={isSubmitting}
              style={{ width: '100%', padding: '12px', marginTop: '10px' }}
            >
              <Send size={16} />
              {isSubmitting ? 'Sending Message...' : 'Submit Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default Contact;
