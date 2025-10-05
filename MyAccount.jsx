import React from 'react';

const MyAccount = () => {
  return (
    <div className="account">
      <h2>My Account</h2>
      <div className="account-sections">
        <div className="profile-section">
          <h3>Profile Information</h3>
          <div className="profile-info">
            <p><strong>Name:</strong> Naresh</p>
            <p><strong>Email:</strong> Naresh143@email.com</p>
            <p><strong>Phone:</strong> +91 9008007001</p>
            <p><strong>Address:</strong> Hyd,pin:45321</p>
            <button className="edit-btn">Edit Profile</button>
          </div>
        </div>
        <div className="orders-section">
          <h3>Recent Orders</h3>
          <div className="order-item">
            <p><strong>Order #1001</strong> - ₹299.00</p>
            <p>Status: Delivered</p>
            <p>Date: Dec 15, 2024</p>
          </div>
          <div className="order-item">
            <p><strong>Order #1002</strong> - ₹699.00</p>
            <p>Status: Shipped</p>
            <p>Date: Dec 18, 2024</p>
          </div>
          <button className="view-all-btn">View All Orders</button>
        </div>
        <div className="settings-section">
          <h3>Account Settings</h3>
          <button className="setting-btn">Change Password</button>
          <button className="setting-btn">Notification Settings</button>
          <button className="setting-btn">Payment Methods</button>
          <button className="setting-btn">Shipping Addresses</button>
        </div>
      </div>
    </div>
  );
};

export default MyAccount;