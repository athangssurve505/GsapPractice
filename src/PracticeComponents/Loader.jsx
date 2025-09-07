import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Loader() {
  useGSAP(() => {
    let tl = gsap.timeline();

    tl.from(".name", {
      x: 100,
      duration: 0.8,
    })
      .from(".opac", {
        opacity: 0,
        x: 160,
        duration: 0.8,
        delay: -0.8,
      })
      .to(".name,.top,.opac", {
        y: -100,
        duration: 0.7,
      })
      .to(
        ".third-part",
        {
          opacity: 0,
          duration: 0.2,
        },
        "<"
      )
      .to(".preloader", {
        scaleY: 0, // shrink vertically
        transformOrigin: "top", // shrink from top
        duration: 2,
        delay:-0.2,
        ease: "expo.inOut",
      })
      .to(".green-bottom", {
        height: "100%", // grow upwards from bottom
        duration: 2,
        ease: "expo.inOut",
        delay: -2.2,
      });
  });

  return (
    <div className="main relative w-full h-full bg-white overflow-hidden">
      {/* ✅ Preloader container without padding */}

      <div className="preloader absolute top-0 left-0 w-full h-full bg-[#333] flex flex-col justify-between items-center">
        {/* ✅ Inner wrapper with padding */}
        <div className="inner flex flex-col justify-between items-center p-8 w-full h-full">
          {/* Top Part */}
          <div className="top-part-preloader flex flex-col items-center uppercase text-white gap-0">
            <div className="w-fit h-fit relative overflow-hidden">
              <span className="block top">Design PortFolio</span>
            </div>

            <div className="w-fit h-fit relative overflow-hidden">
              <span className="block top">&copy; 2025</span>
            </div>
          </div>

          {/* Middle Name Part */}
          <div className="name-part h-fit flex items-center justify-center gap-4 w-full text-white text-6xl font-bold overflow-hidden">
            <span className="name">Abhishek</span>
            <span className="name italic text-[#1CCC94]"> Jha</span>
            <span className="opac">is</span>
            <span className="opac">a</span>
          </div>

          {/* Bottom Third Part */}
          <div className="third-part text-white">Bottom Content</div>
          <div className="green-bottom absolute w-full h-0 bg-[#1CCC94] bottom-0"></div>
        </div>
      </div>
    </div>
  );
}
