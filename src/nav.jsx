import React from 'react'
import Vt from './assets/imgsrc/vt.png'

const nav = () => {
  return (
    <div className="navbar">
      <img src={Vt} alt="Logo" />


      <ul className="navlinks">
        <li><a href="#home ">Home</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#Portfolio">Portfolio</a></li>
        <li><a href="#Contact">Resume</a></li>
        <li><a href="#Contact">Contact</a></li>
        <button>Get in Touch</button>

      </ul>


    </div >
  )
}

export default nav
