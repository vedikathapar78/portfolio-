import React from 'react'
import Developer from './assets/imgsrc/developerr.png'
import Designer from './assets/imgsrc/desginer.png'
import Devvloperr from './assets/imgsrc/devvloperr.png'
import Desingerr from './assets/imgsrc/designer1.png'
import Webm from './assets/imgsrc/webm.png'
import Content2 from './assets/imgsrc/content2.png'
import Ecom from './assets/imgsrc/eccom.png'
import Ecomm from './assets/imgsrc/ecomm.png'
import Landing from './assets/imgsrc/landinggg.png.png'
import Landingg from './assets/imgsrc/landingg.png'
import Branding from './assets/imgsrc/branding.png'
import Brandingg from './assets/imgsrc/brandingg.png'



import Fbox from './immg.jsx'

const features = () => {

  return (
    <div className="features">
      <h5>My Features</h5>
      <h1>What I Do</h1>
     
      <div className="features-container">
      <Fbox
          defaultImg={Developer}
          hoverImg={Devvloperr}
          title="Web Developer"
          description="I am a web developer who creates websites that are simple, attractive, and easy to use. I enjoy turning ideas into real websites that work smoothly on all devices. My goal is to help businesses and individuals build a strong online presence through clean design and reliable websites. "
        />
        <Fbox 
        defaultImg={Designer}
        hoverImg={Desingerr}
        title="Web designing"
        description="I create website designs that look clean, modern, and easy to use. I focus on making websites that are visually attractive and work well on both mobile and desktop devices. Good design helps visitors understand the website easily and makes the business look more professional online. "
        />
        <Fbox
        defaultImg={Webm}
        hoverImg={Content2}
        title="Website Maintenance"
        description="I am a web developer who provides website maintenance services to keep websites running smoothly and efficiently. I make sure websites stay updated, secure, and free from errors. I regularly check performance, fix issues, update content, and ensure everything works properly on all devices."
        
        


        />
        </div>
        <div className="features-container1">

        <Fbox
        defaultImg={Ecom}
        hoverImg={Ecomm}
        title="Ecommerce Development"
        description="I develop eCommerce websites that help businesses sell their products online easily. I create online stores that are simple to use, secure, and work smoothly on all devices. From product pages to payment integration, I make sure everything runs properly so customers can shop without any issues. My goal is to help businesses grow their sales and build a strong online store. "
        />
        <Fbox
        defaultImg={Landing}
        hoverImg={Landingg}
        title="Landing page"
        description="I create landing pages that are designed to capture attention and turn visitors into leads or customers. I focus on clean design, clear messaging, and strong call-to-action sections so users know exactly what to do. My goal is to build landing pages that load fast, work well on all devices, and help businesses get better results from their marketing campaigns. "
        />
        <Fbox
       defaultImg={Branding}
        hoverImg={Brandingg}
        title="Brand building"
        description="I help businesses with brand building by creating a strong and professional online presence. From designing websites to maintaining a consistent look and message across platforms, I focus on making your brand recognizable and trustworthy. My goal is to help businesses stand out, connect with their audience, and grow their brand in the digital world. "
        />




        
      </div>
      
       
     
        
        
  
  
      
    </div>

)
}

export default features
