import React, { useEffect } from "react";
import gojo from "../assets/img1.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function CardEffect() {
  const cards = [gojo, gojo, gojo, gojo, gojo, gojo];

  // Register the ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  useEffect(() => {
    // Apply ScrollTrigger for each card
    gsap.utils.toArray(".card").forEach((card) => {
      gsap.to(card, {
        opacity: 0,
        scale:0,
        duration: 8.8,
        scrollTrigger: {
          trigger: card,
          start: "top 5%",
          end: "bottom 0%",
          markers: true, // remove in production
          scrub: true,
        },
      });
    });
  }, []);

  return (
    <div className="relative w-full min-h-[600vh] flex flex-col items-center bg-black py-20">
      {cards.map((card, index) => (
        <div
          key={index}
          className="card sticky top-[5%] border-2 border-white rounded-xl 
                     w-[300px] h-[400px] flex flex-col justify-between py-6 px-4 items-center mb-20"
        >
          <img
            src={card}
            alt="gojo-image"
            className="h-[250px] w-full rounded-xl object-cover"
          />
          <h1 className="text-2xl font-bold text-white">Gojo Satoru</h1>
        </div>
      ))}
    </div>
  );
}
