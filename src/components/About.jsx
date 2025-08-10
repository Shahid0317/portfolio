import React from 'react'
import LazyImage from './LazyImage'

export default function About(){
  return (
    <div className="card about-card">
      <div className="about-grid">
        <div>
          <h2>About Me</h2>
          <p>Hi — I'm a frontend developer focusing on building accessible, performant React apps. I love turning ideas into delightful products.</p>
          <ul>
            <li>Experience with React, Vite, and modern JS</li>
            <li>Focus on performance and responsive design</li>
            <li>Comfortable with deployment on Netlify / Vercel / GitHub Pages</li>
          </ul>
        </div>
        <div>
          <LazyImage alt="Profile placeholder" src="/profile-placeholder.png" />
        </div>
      </div>
    </div>
  )
}
