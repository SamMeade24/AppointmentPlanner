import React from "react";

export const ContactForm = ({name, setName, phone, setPhone, email, setEmail, handleSubmit}) => {
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
      <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone Number" pattern="^07\d{9}$" />
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email Address" />
      <button type="submit">Add Contact</button>
    </form>
  );
};

