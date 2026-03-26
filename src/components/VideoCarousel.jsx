import highlightFirstmv from "../assets/videos/highlight-first.mp4";
import highlightSectmv from "../assets/videos/hightlight-third.mp4";
import highlightThirdmv from "../assets/videos/hightlight-sec.mp4";
import highlightFourthmv from "../assets/videos/hightlight-fourth.mp4";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import replayImg from "../assets/images/replay.svg";
import playImg from "../assets/images/play.svg";
import pauseImg from "../assets/images/pause.svg";

import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const VideoCarousel = () => {

const highlightsSlides = [
  {
    id: 1,
    textLists: [
      "Enter A17 Pro.",
      "Game-changing chip.",
      "Groundbreaking performance.",
    ],
    video: highlightFirstmv,
    videoDuration: 4,
  },
  {
    id: 2,
    textLists: ["Titanium.", "So strong. So light. So Pro."],
    video: highlightSectmv,
    videoDuration: 5,
  },
  {
    id: 3,
    textLists: [
      "iPhone 15 Pro Max has the",
      "longest optical zoom in",
      "iPhone ever. Far out.",
    ],
    video: highlightThirdmv,
    videoDuration: 2,
  },
  {
    id: 4,
    textLists: ["All-new Action button.", "What will yours do?."],
    video: highlightFourthmv,
    videoDuration: 3.63,
  },
];

const videoRef = useRef([]);
const videoSpanRef = useRef([]);
const videoDivRef = useRef([]);

const [video, setVideo] = useState({
  isEnd: false,
  startPlay: false,
  videoId: 0,
  isLastVideo: false,
  isPlaying: false,
});

const [loadedData, setLoadedData] = useState([]);

const { isEnd, isLastVideo, startPlay, videoId, isPlaying } = video;

useGSAP(() => {

  gsap.to("#slider", {
    transform: `translateX(${-100 * videoId}%)`,
    duration: 2,
    ease: "power2.inOut",
  });

  gsap.to("#video", {
    scrollTrigger: {
      trigger: "#video",
      toggleActions: "restart none none none",
    },
    onComplete: () => {
      setVideo((pre) => ({
        ...pre,
        startPlay: true,
        isPlaying: true,
      }));
    },
  });

}, [isEnd, videoId]);



useEffect(() => {

let currentProgress = 0;
let span = videoSpanRef.current;

if (span[videoId]) {

  let anim = gsap.to(span[videoId], {

    onUpdate: () => {

      const progress = Math.ceil(anim.progress() * 100);

      if (progress !== currentProgress) {

        currentProgress = progress;

        gsap.to(videoDivRef.current[videoId], {
          width:
            window.innerWidth < 760
              ? "10vw"
              : window.innerWidth < 1200
              ? "10vw"
              : "4vw",
        });

        gsap.to(span[videoId], {
          width: `${currentProgress}%`,
          backgroundColor: "white",
        });

      }
    },

    onComplete: () => {

      if (isPlaying) {

        gsap.to(videoDivRef.current[videoId], {
          width: "12px",
        });

        gsap.to(span[videoId], {
          backgroundColor: "#afafaf",
        });

      }

    },
  });

  if (videoId === 0) {
    anim.restart();
  }

  const animUpdate = () => {

    if (!videoRef.current[videoId]) return;

    anim.progress(
      videoRef.current[videoId].currentTime /
      highlightsSlides[videoId].videoDuration
    );

  };

  if (isPlaying) {
    gsap.ticker.add(animUpdate);
  } else {
    gsap.ticker.remove(animUpdate);
  }

}

}, [videoId, startPlay]);



useEffect(() => {

if (loadedData.length > 3) {

  const videoEl = videoRef.current[videoId];

  if (!videoEl) return;

  if (!isPlaying) {
    videoEl.pause();
  } else {
    startPlay && videoEl.play();
  }

}

}, [startPlay, videoId, isPlaying, loadedData]);



const handleProcess = (type, i) => {

switch (type) {

  case "video-end":
    setVideo((pre) => ({ ...pre, isEnd: true, videoId: i + 1 }));
    break;

  case "video-last":
    setVideo((pre) => ({ ...pre, isLastVideo: true }));
    break;

  case "video-reset":
    setVideo((pre) => ({ ...pre, videoId: 0, isLastVideo: false }));
    break;

  case "pause":
    setVideo((pre) => ({ ...pre, isPlaying: !pre.isPlaying }));
    break;

  case "play":
    setVideo((pre) => ({ ...pre, isPlaying: !pre.isPlaying }));
    break;

  default:
    return video;

}

};



const handleLoadedMetaData = (i, e) => {
setLoadedData((pre) => [...pre, e]);
};



return (
  <>

    <div id="video" className="w-full flex justify-center overflow-hidden">

      <div className="flex items-center max-w-[1200px] w-full overflow-hidden">

        {highlightsSlides.map((list, i) => (

          <div
            key={list.id}
            id="slider"
            className="flex-shrink-0 w-full sm:pr-20 pr-10"
          >

            <div className="video-carousel_container">

              <div className="w-full h-full flex-center rounded-3xl overflow-hidden bg-black">

                <video
                  playsInline
                  className={`${list.id === 2 ? "translate-x-44" : ""} pointer-events-none w-full h-full object-cover`}
                  preload="auto"
                  muted
                  ref={(el) => (videoRef.current[i] = el)}
                  onEnded={() =>
                    i !== 3
                      ? handleProcess("video-end", i)
                      : handleProcess("video-last")
                  }
                  onPlay={() =>
                    setVideo((pre) => ({ ...pre, isPlaying: true }))
                  }
                  onLoadedMetadata={(e) => handleLoadedMetaData(i, e)}
                >

                  <source src={list.video} type="video/mp4" />

                </video>

              </div>

              <div className="absolute top-12 left-[5%] z-10">

                {list.textLists.map((text, index) => (
                  <p key={index} className="md:text-2xl text-xl font-medium">
                    {text}
                  </p>
                ))}

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>


    <div className="w-full flex justify-center mt-10 relative z-50">

      <div className="flex items-center gap-4 bg-black/40 backdrop-blur-md rounded-full py-5 px-7">

        {highlightsSlides.map((_, i) => (

          <span
            key={i}
            className="w-3 h-3 bg-white/40 rounded-full relative cursor-pointer"
            ref={(el) => (videoDivRef.current[i] = el)}
          >

            <span
              className="absolute h-full w-0 bg-white rounded-full"
              ref={(el) => (videoSpanRef.current[i] = el)}
            />

          </span>

        ))}

      </div>


      <button className="control-btn ml-5">

        <img
          src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
          alt={isLastVideo ? "replay" : !isPlaying ? "play" : "pause"}
          onClick={
            isLastVideo
              ? () => handleProcess("video-reset")
              : !isPlaying
              ? () => handleProcess("play")
              : () => handleProcess("pause")
          }
        />

      </button>

    </div>

  </>
  );
};

export default VideoCarousel;