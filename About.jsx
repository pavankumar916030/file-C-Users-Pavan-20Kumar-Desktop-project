import React from 'react';

const About = () => {
  return (
    <div className="about">
      <h2>About Our Company</h2>
      <div className="about-content">
        <div className="company-story">
          <h3>Our Story</h3>
          <p>Founded in 2020, Shopping Platform started as a small tech startup with a big vision: to make online shopping accessible, affordable, and enjoyable for everyone. What began as a simple idea has grown into a trusted marketplace serving thousands of customers worldwide.</p>
        </div>
        <div className="mission-vision">
          <div className="mission">
            <h3>Our Mission</h3>
            <p>To provide high-quality products at competitive prices while delivering exceptional customer service and creating a seamless shopping experience.</p>
          </div>
          <div className="vision">
            <h3>Our Vision</h3>
            <p>To become the world's most customer-centric online marketplace, where people can find and discover anything they want to buy online.</p>
          </div>
        </div>
        <div className="values">
          <h3>Our Values</h3>
          <div className="values-grid">
            <div className="value-item">
              <h4>Quality First</h4>
              <p>We carefully curate our products to ensure the highest quality standards.</p>
            </div>
            <div className="value-item">
              <h4>Customer Focus</h4>
              <p>Our customers are at the heart of everything we do.</p>
            </div>
            <div className="value-item">
              <h4>Innovation</h4>
              <p>We continuously improve our platform with cutting-edge technology.</p>
            </div>
            <div className="value-item">
              <h4>Trust</h4>
              <p>We build lasting relationships through transparency and reliability.</p>
            </div>
          </div>
        </div>
        <div className="stats">
          <h3>Our Achievements</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <h4>50K+</h4>
              <p>Happy Customers</p>
            </div>
            <div className="stat-item">
              <h4>10K+</h4>
              <p>Products</p>
            </div>
            <div className="stat-item">
              <h4>99%</h4>
              <p>Customer Satisfaction</p>
            </div>
            <div className="stat-item">
              <h4>24/7</h4>
              <p>Support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;