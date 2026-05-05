import React, { useRef } from "react";

function Contact() {
  const nameRef = useRef();
  const messageRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Name: ${nameRef.current.value}\nMessage: ${messageRef.current.value}`
    );
  };

  return (
    <div className="container">
      <h1>Contact</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" ref={nameRef} />
        <textarea placeholder="Message" ref={messageRef}></textarea>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Contact;