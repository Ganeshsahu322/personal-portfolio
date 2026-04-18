import React from 'react'
import "./Hero.css"

//../../assets/profile_img.png
//import profile_img from "../../assets/profile_img.png";

import profile_img from "../../assets/photo3.png";
const Hero = () => {
  return (
    <div className='hero' id='home'>
      <img src={profile_img} alt="" height="300px"/>
      <h1><span>I'm Ganesh sah,</span> FullStack developer.</h1>
      <p>I am a fullstack developer from Grugram, india with 2 years of experience in companies like future cloud.</p>
      <div className='hero-action'>
        <div className='hero-connect'>Connect With me </div>
        <div className='hero-resume'>My resume</div>
      </div>
    </div>
  )
}

export default Hero
