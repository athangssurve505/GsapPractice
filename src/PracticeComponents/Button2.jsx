import gsap from "gsap";
import { useRef } from "react";

export default function Button2() {
  const tlRef = useRef(null);
  const animEnter = () => {
    if (tlRef.current) {
      tlRef.current.kill();
    }
    gsap.killTweensOf([".cover-up", ".inside-text", ".hover-text"]);
    const tl = gsap.timeline();

    tl.to(".cover-up", {
      scaleX: 1,
      scaleY: 0.2,
      duration: 0.1,
      transformOrigin: "center center",
    })
      .to(".cover-up", {
        scaleY: 1,
        duration: 0.2,
        transformOrigin: "center center",
      })
      .to(".inside-text", {
        opacity: 1,
        duration: 0.1,
      })
      .from(
        ".inside-text",
        {
          y: 10,
          duration: 0.3,
        },
        "-=0.2"
      );

    gsap.to(".hover-text", {
      opacity: 0,
      y: 10,
      duration: 0.1,
    });
  };

  const animExit = () => {
    const tl = gsap.timeline();

    tl.to(".cover-up", {
      scale: 0,

      duration: 0.5,
      ease: "power2.inOut",
      transformOrigin: "center center",
    })
      .to(
        ".inside-text",
        {
          opacity: 0,
          duration: 0.1,
        },
        "-=0.4"
      )
      .to(
        ".hover-text",
        {
          y: 0,
          opacity: 1,
          duration: 0.2,
        },
        "-=0.2"
      );
  };

  return (
    <div className="button-wrapper relative overflow-hidden rounded-full">
      <div
        onMouseEnter={animEnter}
        onMouseLeave={animExit}
        onClick={() => {
          console.log("button Clicked");
        }}
        className="hover-me flex justify-center items-center text-2xl cursor-pointer
          border-2 border-white w-70 h-20 rounded-full relative z-20"
      >
        <p className="relative z-30 text-white hover-text">Hover me</p>
      </div>

      {/* Cover-up is visible but starts shrunk down */}
      <div className="cover-up absolute text-2xl w-full h-full bg-white rounded-full z-10 pointer-events-none top-0 left-0 scale-0 flex justify-center items-center">
        <p className="  text-black inside-text ">Hover me</p>
      </div>
    </div>
  );
}
