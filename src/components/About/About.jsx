import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

function About() {
  return (
   <div className='about'>
<div className="about-left">
<img src= {about_img}alt="" className='about-img' />
<img src= {play_icon}alt="" className='play-icon' />
</div>

<div className="about-right">
<h3>ABOUT UNIVERSITY</h3>
<h2>Nurturing Tomorrow's Leaders Today</h2>
<p>Our university is a place where knowledge meets opportunity, dedicated to nurturing the next generation of thinkers, innovators, and leaders. With a strong foundation in academic excellence.</p>
<p>Beyond academics, we foster a culture of creativity, collaboration, and innovation. Students are encouraged to explore their passions, engage in research, and participate in extracurricular activities that broaden their horizons and enhance personal growth. </p>
<p>At the heart of our vision lies a commitment to shaping responsible citizens and professionals who can make a meaningful impact in society. </p>
</div>
   </div>
  )
}

export default About