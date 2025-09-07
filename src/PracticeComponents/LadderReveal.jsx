import React from 'react'
import gsap from "gsap";
import {useGSAP} from "@gsap/react"

export default function LadderReveal() {

  useGSAP(()=>{
    gsap.to(".ladder",{
      height:0,
      duration:0.3,
      stagger:0.1,
      delay:0.5,
      ease:"ease-in-out"
    })
  })
  return (
    <div>
  <div className="w-full h-screen bg-white relative">
    <div className="wrapper absolute h-full w-full top-0 flex ">
      <div className="ladder h-full  bg-black flex-1"></div>
      <div className="ladder h-full  bg-black flex-1"></div>
      <div className="ladder h-full  bg-black flex-1"></div>
      <div className="ladder h-full  bg-black flex-1"></div>
      <div className="ladder h-full  bg-black flex-1"></div>
      <div className="ladder h-full  bg-black flex-1"></div>
      <div className="ladder h-full  bg-black flex-1"></div>
      <div className="ladder h-full  bg-black flex-1"></div>
      <div className="ladder h-full  bg-black flex-1"></div>
    </div>
  </div>
</div>

  )
}
