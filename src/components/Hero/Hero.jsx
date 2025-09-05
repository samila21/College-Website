import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'
function Hero() {
  return (
    <div className='hero container '>
<div className="hero-text">
    <h1>We Ensure better education for a better world</h1>
    <p>A vibrant hub of learning and growth, where students are empowered with knowledge, skills, 
        and opportunities to shape their future. It fosters innovation, creativity, 
        and excellence through academics, research, and a dynamic campus life.</p>
<button className='btn'>Explore more  <img src={dark_arrow} alt="" /></button>
</div>

    </div>
  )
}

export default Hero