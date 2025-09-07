import React from 'react'
import gsap from "gsap";
import {useGSAP} from "@gsap/react"
import "./Basic.css"

export default function Timeline() {

    useGSAP(()=>{
        const tl = gsap.timeline()
        tl.to(".box1",{
            x:500,
            duration:1,
            repeat:-1,
            yoyo:true,
            ease:"none"
        })

        .from(".box2", {
            x: -200,          // start 200px left
            y: 100,           // start 100px down
            opacity: 0,       // start invisible
            scale: 0.5,       // start smaller
            rotation: -45,    // start rotated
            duration: 1.5,    // 1.5 seconds animation
            ease: "power2.out", // easing
            delay: 0.3,
            repeat:-1,
            yoyo:true,       // wait 0.3s before starting
            onComplete: () => console.log("Animation complete!")
          })
          .fromTo(
            ".box3",
            {
              x: -300,        // start 300px left
              y: 50,          // start 50px down
              opacity: 0,     // invisible
              scale: 0.5,     // smaller
              rotation: -90   // rotated
            },
            {
              x: 300,         // end 300px right
              y: 0,           // move to final y position
              opacity: 1,     // fully visible
              scale: 1,       // normal size
              rotation: 0,    // no rotation
              duration: 2,    // 2 seconds
              ease: "power2.inOut", // easing in and out
              repeat: -1,     // infinite repeat
              yoyo: true      // reverses back
            }
          );
      

    },[])
    
  return (
    <div>
        <h1 className='timeline-text'>We have started our Animation after previous box finishes its Animation</h1>
      <div className="box1">I am Gsap To Animation</div>
      <div className="box2">I am Gsap From Animation</div>
      <div className="box3">I am Gsap FromTo Animation</div>
    </div>
  )
}
