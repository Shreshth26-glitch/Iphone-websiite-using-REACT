import React, { useEffect, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from "@gsap/react";

import heroVideo from '../assets/videos/hero.mp4'
import smallHeroVideo from '../assets/videos/smallHero.mp4'

const Hero = () => {

  const [videoSrc, setVideoSrc] = useState(
    window.innerWidth < 760 ? smallHeroVideo : heroVideo
  )

  const handleVideoScript = () => {
    if (window.innerWidth < 760) {
      setVideoSrc(smallHeroVideo)
    } else {
      setVideoSrc(heroVideo)
    }
  }

  useEffect(() => {
    window.addEventListener('resize', handleVideoScript)
    return () => {
      window.removeEventListener('resize', handleVideoScript)
    }
  }, [])

  useGSAP(() => {
    gsap.to('#hero', { opacity: 1, y: 0, delay: 2 })
    gsap.to('#cta', { opacity: 1, y: 0, delay: 2 })
  }, [])

  return (
    <section className='w-full nav-height bg-black pt-20 md:pt-24 pb-24 md:pb-32 flex justify-center'>

      <div className='flex flex-col items-center gap-6 md:gap-16 w-full'>

        {/* Title */}
        <p
          id='hero'
          className='text-xl sm:text-2xl md:text-3xl font-semibold text-gray-100 opacity-0 text-center'
        >
          iPhone 15 Pro
        </p>

        {/* Video */}
        <div className='w-11/12 sm:w-9/12 md:w-7/12 flex justify-center'>
          <video
            className='pointer-events-none w-full object-cover rounded-xl'
            autoPlay
            muted
            loop
            playsInline
            preload='auto'
            key={videoSrc}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </div>

        {/* CTA */}
        <div
          id='cta'
          className='flex flex-col items-center opacity-0 translate-y-10 md:mt-6 gap-3'
        >
          <a href="#highlights" className='btn'>
            Buy
          </a>

          <p className='text-base md:text-lg text-gray-300 text-center'>
            From $199/month or $999
          </p>
        </div>

      </div>

    </section>
  )
}

export default Hero