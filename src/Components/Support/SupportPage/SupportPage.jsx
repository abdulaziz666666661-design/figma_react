import React, { useState } from 'react';

const SupportPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
    agreed: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = () => {
    if (!formData.agreed) {
      alert('Please agree to Terms of Use and Privacy Policy');
      return;
    }
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
  };

  const movies = [
    { title: "Heist Korea", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=200&h=300&fit=crop" },
    { title: "Stranger Things", img: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=200&h=300&fit=crop" },
    { title: "The Blind", img: "https://images.unsplash.com/photo-1574267432644-f02d5a3c5fc9?w=200&h=300&fit=crop" },
    { title: "The Defenders", img: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=200&h=300&fit=crop" },
    { title: "Black Panther", img: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=200&h=300&fit=crop" },
    { title: "Moonlight", img: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=200&h=300&fit=crop" },
    { title: "Fire", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=200&h=300&fit=crop" },
    { title: "Khailee", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=200&h=300&fit=crop" }
  ];

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', marginTop: '130px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', fontWeight: '700' }}>
              Welcome to our support page!
            </h1>
            <p style={{ color: '#999', fontSize: '1rem', lineHeight: '1.6', marginBottom: '40px' }}>
              We're here to help you with any problems you may be having with our product.
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              {movies.map((movie, index) => (
                <div key={index} style={{ aspectRatio: '2/3', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
                  <img src={movie.img} alt={movie.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#0a0a0a', border: '1px solid #222', borderRadius: '12px', padding: '40px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              <div>
                <label style={{ color: '#fff', fontSize: '0.95rem', marginBottom: '8px', display: 'block', fontWeight: '500' }}>
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  style={{ width: '100%', background: '#000', border: '1px solid #333', borderRadius: '6px', padding: '12px 16px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}
                />
              </div>
              <div>
                <label style={{ color: '#fff', fontSize: '0.95rem', marginBottom: '8px', display: 'block', fontWeight: '500' }}>
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  style={{ width: '100%', background: '#000', border: '1px solid #333', borderRadius: '6px', padding: '12px 16px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              <div>
                <label style={{ color: '#fff', fontSize: '0.95rem', marginBottom: '8px', display: 'block', fontWeight: '500' }}>
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your Email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ width: '100%', background: '#000', border: '1px solid #333', borderRadius: '6px', padding: '12px 16px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}
                />
              </div>
              <div>
                <label style={{ color: '#fff', fontSize: '0.95rem', marginBottom: '8px', display: 'block', fontWeight: '500' }}>
                  Phone Number
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <select style={{ background: '#000', border: '1px solid #333', borderRadius: '6px', padding: '12px', color: '#fff', cursor: 'pointer', outline: 'none', minWidth: '90px' }}>
                    <option>🇺🇿 +998</option>
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+998"
                    value={formData.phone}
                    onChange={handleChange}
                    style={{ flex: 1, background: '#000', border: '1px solid #333', borderRadius: '6px', padding: '12px 16px', color: '#fff', fontSize: '0.95rem', outline: 'none' }}
                  />
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ color: '#fff', fontSize: '0.95rem', marginBottom: '8px', display: 'block', fontWeight: '500' }}>
                Message
              </label>
              <textarea
                name="message"
                placeholder="Enter your Message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                style={{ width: '100%', background: '#000', border: '1px solid #333', borderRadius: '6px', padding: '12px 16px', color: '#fff', fontSize: '0.95rem', outline: 'none', resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '24px 0' }}>
              <input
                type="checkbox"
                name="agreed"
                id="agree"
                checked={formData.agreed}
                onChange={handleChange}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <label htmlFor="agree" style={{ color: '#999', fontSize: '0.9rem', cursor: 'pointer' }}>
                I agree with Terms of Use and Privacy Policy
              </label>
            </div>

            <button
              onClick={handleSubmit}
              style={{ width: '100%', background: '#ff0000', color: '#fff', border: 'none', borderRadius: '6px', padding: '14px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', transition: 'background 0.3s ease' }}
              onMouseOver={(e) => e.target.style.background = '#cc0000'}
              onMouseOut={(e) => e.target.style.background = '#ff0000'}
            >
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;