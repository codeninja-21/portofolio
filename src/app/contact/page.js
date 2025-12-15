'use client';

import { useState, useEffect } from 'react';
import styles from './contact.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState(''); // 'success', 'error', ''
  const [savedData, setSavedData] = useState(null);

  // Load saved draft from localStorage on mount (Module 4)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('contactDraft');
      if (saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFormData(JSON.parse(saved));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSavedData('Draft loaded from storage');
      }
    }
  }, []);

  // Save to localStorage on change (Module 4)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem('contactDraft', JSON.stringify(formData));
    }, 500); // Debounce save

    return () => clearTimeout(timeoutId);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation (Module 4: Conditional)
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    // Simulate submission
    console.log('Form Submitted:', formData);
    setStatus('success');
    
    // Clear form and storage
    setFormData({ name: '', email: '', message: '' });
    localStorage.removeItem('contactDraft');
    setSavedData(null);
  };

  return (
    <div className={styles.container}>
      <h1 className="section-title">Contact Me</h1>
      
      {savedData && (
        <div className={styles.savedNotice}>
          {savedData}
        </div>
      )}

      {/* Module 4: Conditional Rendering for Success/Error */}
      {status === 'success' && (
        <div className={`${styles.statusMessage} ${styles.success}`}>
          Message sent successfully! I&apos;ll get back to you soon.
        </div>
      )}

      {status === 'error' && (
        <div className={`${styles.statusMessage} ${styles.error}`}>
          Please fill in all fields.
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className="input-group">
          <label htmlFor="name">Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="Your Name"
          />
        </div>

        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="your@email.com"
          />
        </div>

        <div className="input-group">
          <label htmlFor="message">Message</label>
          <textarea 
            id="message" 
            name="message" 
            rows="5" 
            value={formData.message} 
            onChange={handleChange} 
            placeholder="Tell me about your project..."
          ></textarea>
        </div>

        <button type="submit" className={`btn ${styles.submitBtn}`}>
          Send Message
        </button>
      </form>
    </div>
  );
}
