import React from 'react'

const skills = ['JavaScript', 'React', 'HTML', 'CSS', 'Vite', 'Responsive Design']

export default function Skills(){
  return (
    <div className="card">
      <h2>Skills</h2>
      <ul className="skills-list">
        {skills.map((s,i) => <li key={i}>{s}</li>)}
      </ul>
    </div>
  )
}
