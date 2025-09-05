import React from 'react'
import NavBar from './components/NavBar/NavBar'
import Hero from './components/Hero/Hero'
import Programs from './components/Programs/Programs'
import Title from './components/Title/Title'
import About from './components/About/About'
import Campus from './components/Campus/Campus'
import Testimonial from './components/Testimonials/Testimonial'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
const App = () => {
  return (
    <div>
<NavBar/>
<Hero/>
<div className="containe">
  <Title subTitle='Our PROGRAM' title = 'What We Offer'/>
<Programs/>
<About/>
<Title subTitle='Gallery' title = 'Campus Photos'/>
<Campus/>
<Title subTitle='TESTIMONIAL' title = 'What Student Says'/>
<Testimonial/>
<Title subTitle='CONTACT US' title = 'Get In Touch'/>
<Contact/>
<Footer/>
</div>

</div>
  )
}

export default App
