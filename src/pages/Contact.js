// ContactPage.js

import React from 'react';
import '../styles/Contact.css';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const success_alert = () => {   
  alert("Your form has been submitted successfully0")
}
const ContactPage = () => {
  return (
    <div className="container">
      <h1 className="headline">How Can We Help You</h1>
      <div className="contact-section">
        <div className="contact-info">
          <div>
            <p><FaMapMarkerAlt className="icon"/>  LJ Campus, LJ College Rd, near Sanand </p>
          </div>
        </div>
        <div className="contact-info">
          <div>
            <p><FaPhone className="icon"/>  +91 9023002653</p>
          </div>
        </div>
        <div className="contact-info">
          <div>
            <p><FaEnvelope className="icon"/>     EbookHive@gmail.com</p>
          </div>
        </div>
      </div>
      <div className="contact-form">
        <div className="form-container">
          <h2>Reach Us</h2>
          <form>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <input type="mobile" placeholder="Mobile no" /> 
            <input type="text" placeholder="Subject" /> 
            <textarea placeholder="Message"></textarea>
            <button onClick={() => success_alert()} >Submit</button>
          </form>
        </div>
                <div className="map">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.918408643294!2d72.48409787423299!3d22.990027617543976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9aee6c89a621%3A0x872df2d55fbb0008!2sLJ%20University!5e0!3m2!1sen!2sin!4v1717937790432!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;