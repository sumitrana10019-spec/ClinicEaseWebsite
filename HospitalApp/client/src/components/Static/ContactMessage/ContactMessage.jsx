import React from 'react';
import './ContactMessage.css';
import LocationMap from './LocationMap.jsx';
import MessageForm from './MessageForm.jsx';

const ContactMessage = () => {
  return (
    <>
    <div className="row message-container">
        <div className="col-md-4">
            <LocationMap />
        </div>
        <div className="col-md-6">
            <MessageForm />
        </div>
    </div>

    </>
  )
}

export default ContactMessage;