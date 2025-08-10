import React from 'react'
import LazyImage from './LazyImage'

const projects = [
  {
    title: 'Project One',
    desc: 'A short description of project one.',
    link: '#'
  },
  {
    title: 'Project Two',
    desc: 'A short description of project two.',
    link: '#'
  },
  {
    title: 'Project Three',
    desc: 'A short description of project three.',
    link: '#'
  }
]

export default function Projects(){
  return (
    <div className="grid">
      {projects.map((p, i) => (
        <article key={i} className="card project">
          <div className="project-thumb">
            <LazyImage src="/project-placeholder.png" alt={p.title} />
          </div>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          <a href={p.link} className="btn">View</a>
        </article>
      ))}
    </div>
  )
}
