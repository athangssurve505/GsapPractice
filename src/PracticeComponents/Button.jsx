import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Button() {

  const animEnter = () => {
    gsap.killTweensOf(".cover-up");
    gsap.set(".cover-up", { top: "100%", opacity: 1 });
  
        gsap.to(".cover-up", {
            top: 0, // move the cover to the right
            duration: 0.5,
            scale:1.2,
            opacity:1,
            ease: "power2.out",
          });
          gsap.to(".button-wrapper", {
            translateY: "-6px",
             ease: "power2.inOut"
          });

     }
  
  

  // Mouse leave animation
  const animExit = () => {
    const tl = gsap.timeline()
  tl.to(".cover-up", {
    top: "-100%", // move cover below button
    duration: 0.5,
    scale:1,
    ease: "power2.inOut",
    
  })

  gsap.to(".button-wrapper", {
    y: 0, // move button back
    duration: 0.3,
    ease: "power2.inOut",
  });
};

  return (
    <div className=" button-wrapper relative overflow-hidden rounded-full">
      <div
        onMouseEnter={animEnter}
        onMouseLeave={animExit}
        className="hover-me flex justify-center items-center text-2xl cursor-pointer
      border-2 border-white w-50 h-50 rounded-full relative z-11  "
      >
        <p className="relative z-13 text-red-500">Hover me</p>
      </div>
      <div className="cover-up absolute w-50 h-50 bg-white rounded-full z-10 pointer-events-none"></div>
    </div>
  );
}
