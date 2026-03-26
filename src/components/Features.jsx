import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/all"
gsap.registerPlugin(ScrollTrigger)

import ExploreVideo from '../assets/videos/explore.mp4'
import { useRef } from 'react'
import Explore1Img from "../assets/images/explore1.jpg"
import Explore2Img from "../assets/images/explore2.jpg"

const Features = () => {

  const videoRef = useRef(null)

  const animateWithGsap = (target, animationProps, scrollProps) => {
    gsap.to(target, {
      ...animationProps,
      scrollTrigger: {
        trigger: target,
        start: "top 85%",
        toggleActions: "restart reverse restart reverse",
        ...scrollProps
      }
    })
  }

  useGSAP(() => {

    gsap.set(".g_grow", { opacity: 0, scale: 0.9 })
    gsap.set(".g_text", { opacity: 0, y: 80 })

    gsap.to("#exploreVideo", {
      scrollTrigger: {
        trigger: "#exploreVideo",
        start: "-10% bottom"
      },
      onComplete: () => {
        videoRef.current?.play()
      }
    })

    animateWithGsap("#features_title", { y: 0, opacity: 1 })

    animateWithGsap(
      ".g_grow",
      { scale: 1, opacity: 1, ease: "power1.out" },
      { scrub: 1 }
    )

    animateWithGsap(
      ".g_text",
      { y: 0, opacity: 1, duration: 1 }
    )

  }, [])

  return (
    <section className="w-full common-padding bg-zinc-900 relative overflow-hidden">

      <div className="screen-max-width">

        <div className="mb-12 w-full">
          <h1 id="features_title" className="section-heading">
            Explore the full story.
          </h1>
        </div>

        <div className="flex flex-col items-center">

          <div className="mt-32 mb-24 text-center">
            <h2 className="text-5xl lg:text-7xl font-semibold text-white">
              iPhone.
            </h2>
            <h2 className="text-5xl lg:text-7xl font-semibold text-white">
              Forged in titanium.
            </h2>
          </div>

          {/* VIDEO */}

          <div className="w-full max-w-[1000px] h-[50vh] overflow-hidden rounded-xl">
            <video
              id="exploreVideo"
              ref={videoRef}
              playsInline
              muted
              autoPlay
              preload="none"
              className="w-full h-full object-cover"
            >
              <source src={ExploreVideo} type="video/mp4" />
            </video>
          </div>

          {/* IMAGES */}

          <div className="flex flex-col md:flex-row gap-6 w-full max-w-[1000px] mt-16">

            <div className="w-full md:w-1/2 h-[50vh] overflow-hidden rounded-xl">
              <img
                src={Explore1Img}
                alt="titanium"
                className="w-full h-full object-cover g_grow"
              />
            </div>

            <div className="w-full md:w-1/2 h-[50vh] overflow-hidden rounded-xl">
              <img
                src={Explore2Img}
                alt="titanium 2"
                className="w-full h-full object-cover g_grow"
              />
            </div>

          </div>

          {/* TEXT */}

          <div className="flex flex-col md:flex-row gap-10 w-full max-w-[1000px] mt-16">

            <p className="feature-text g_text">
              iPhone 15 Pro is{" "}
              <span className="text-white">
                the first iPhone to feature an aerospace-grade titanium design
              </span>, using the same alloy that spacecrafts use for missions to Mars.
            </p>

            <p className="feature-text g_text">
              Titanium has one of the best strength-to-weight ratios of any metal,
              making these our{" "}
              <span className="text-white">
                lightest Pro models ever.
              </span> You'll notice the difference the moment you pick one up.
            </p>

          </div>

        </div>
      </div>
    </section>
  )
}

export default Features