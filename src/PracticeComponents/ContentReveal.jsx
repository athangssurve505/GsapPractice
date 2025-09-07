import React from 'react'
import gsap from "gsap";
import {useGSAP} from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger";


export default function ContentReveal() {

    gsap.registerPlugin(ScrollTrigger);
    

    useGSAP(() => {
        let tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".main",   // 👈 common parent div
            markers: true,
            start: "50% 50%",  
            end: "100% 40%",
            scrub: 3,
            pin:true
          }
        });
      
        tl.to(".top", {
          y: "-100%",
          opacity:0
        },)
        .to(".bottom", {
          y: "100%",
          opacity:0
        }, "<"); 
        
        ScrollTrigger.create({
            trigger: ".center",
            start: "100% 40%",   // when curtain animation ends
            end: "190% 10%",       // how long you want to keep it pinned
            pin: ".main",      // pin only the center content
            markers: {
              startColor:"purple",
              endColor:"darkblue",
              // fontSize:"2rem"
            },
          });
        });
        
      
      


  return (
    <div className="min-h-[600vh]">
    <div className="upper wrapper bg-amber-700 h-screen w-full"></div>
    <div className="main w-full min-h-screen flex justify-center items-center bg-black relative">
      {/* Top Half */}
      <div className=" top z-4  top-0 absolute  left-0 w-full h-1/2 bg-white overflow-hidden">
        <h1 className="absolute text-black text-[15vw] font-bold uppercase 
                       top-[100%] left-1/2 translate-x-[-50%] translate-y-[-50%]">
          Projects
        </h1> 
      </div>

      <div className=" relative  z-2 center bg-amber-500 w-full h-screen flex justify-center items-center">
        <h1 className='text-7xl '>My Projects are here you can see them easily</h1>
      </div>

      {/* Bottom Half */}
      <div className=" bottom z-4 absolute bottom-0 left-0 w-full h-1/2 bg-white overflow-hidden">
        <h1 className="absolute text-black text-[15vw] font-bold uppercase 
                       top-[0] left-1/2 translate-x-[-50%] translate-y-[-50%]">
          Projects
        </h1>
      </div>
    </div>
    </div>
  )
}
