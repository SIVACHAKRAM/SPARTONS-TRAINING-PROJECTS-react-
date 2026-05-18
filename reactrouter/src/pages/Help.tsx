import './PageStyles.css';

const Help = () => {
  const faqs = [
    { q: 'How do I reset my password?', a: 'Go to Settings and click on "Change Password".' },
    { q: 'How can I export data?', a: 'Navigate to Reports and click "Generate New" to create custom exports.' },
    { q: 'How do I add new users?', a: 'Go to Users page and click the "Add User" button.' },
    { q: 'Where can I see analytics?', a: 'The Analytics page provides detailed insights and metrics.' },
  ];

  return (
    <div className="page-container">
      <h2>Help Center</h2>
      <div className="content-section">
        <h3>Frequently Asked Questions</h3>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <h4>❓ {faq.q}</h4>
              <p>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="content-section">
        <h3>Contact Support</h3>
        <div className="contact-info">
          <p>📧 Email: support@example.com</p>
          <p>📞 Phone: +1 (555) 123-4567</p>
          <p>💬 Live Chat: Available 24/7</p>
        </div>
      </div>
    </div>
  );
};

export default Help;

