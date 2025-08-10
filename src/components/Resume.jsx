import React from 'react'

export default function Resume(){
  return (
    <div className="card">
      <p>You can attach a downloadable resume here. Example:</p>
      <a href="/resume.pdf" className="btn" download>Download Resume (PDF)</a>
      <h3>Experience</h3>
      <ul>
        <li>Frontend Developer — Company A</li>
        <li>Junior Developer — Company B</li>
      </ul>
    </div>
  )
}
