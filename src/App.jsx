import React, { Suspense, lazy } from 'react'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'
import LazyImage from './components/LazyImage'

const Projects = lazy(() => import('./components/Projects'))
const Resume = lazy(() => import('./components/Resume'))

export default function App(){
  return (
    <div className="container">
      <header className="hero">
        <div>
          <h1>Shahid Zaheer SuhailJafar Mulla</h1>
          <p>Frontend Engineer • React Developer • Problem Solver</p>
        </div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="about"><About /></section>

        <section id="projects">
          <h2>Projects</h2>
          <Suspense fallback={<div>Loading Projects...</div>}>
            <Projects />
          </Suspense>
        </section>

        <section id="skills"><Skills /></section>

        <section id="resume">
          <h2>Resume</h2>
          <Suspense fallback={<div>Loading Resume...</div>}>
            <Resume />
          </Suspense>
        </section>

        <section id="contact"><Contact /></section>
      </main>

      <footer className="footer">
        <p>Built with React — optimized for production (code splitting + lazy loading)</p>
      </footer>
    </div>
  )
}
