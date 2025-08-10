import React from 'react'

export default function Contact(){
  return (
    <div className="card">
      <h2>Contact</h2>
      <p>Get in touch — I'd love to hear about new opportunities.</p>
      <form onSubmit={(e)=>{ e.preventDefault(); alert('Form submitted (demo). Replace with real endpoint).') }}>
        <label>
          Name
          <input name="name" required/>
        </label>
        <label>
          Email
          <input name="email" type="email" required/>
        </label>
        <label>
          Message
          <textarea name="message" rows="4" required/>
        </label>
        <button className="btn" type="submit">Send</button>
      </form>
    </div>
  )
}
