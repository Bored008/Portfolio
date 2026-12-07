"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
import dynamic from "next/dynamic";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedButton from "@/components/effects/AnimatedButton";
import { rockyBilly } from "@/fonts";

const ResumeModal = dynamic(() => import("@/components/ResumeModal"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top+=150 bottom",
          end: "top+=600 bottom",
          scrub: 2,
          markers: false,
        },
      });
      tl.from(".about >*", {
        z: -500,
        opacity: 0,
        duration: 2,
        stagger: 0.5,
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      ref={aboutRef}
      className="about flex flex-col items-center gap-4 mt-9 md:mt-0 pt-6"
      id="about"
      style={{ perspective: "1000px" }}
    >
      <div className="relative overflow-visible">
        <motion.div
          drag
          dragConstraints={{
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
          }}
          dragElastic={0.5}
          className="flex flex-col items-center"
        >
          <div className="relative">
            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className={`${rockyBilly.className} text-transparent text-stroke absolute top-0 left-0 text-3xl md:text-7xl leading-[3.4]`}
            >
              Web Designer
            </motion.div>
            <div
              className={`${rockyBilly.className} overflow-visible z-10 bg-linear-to-b from-[#EA8E4B] to-[#FAED44] bg-clip-text text-transparent text-3xl md:text-7xl leading-[3.7]`}
            >
              Web Designer
            </div>
          </div>
          <div className="relative -mt-10 md:-mt-20">
            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className={`${rockyBilly.className} text-transparent text-stroke absolute top-0 left-0 text-3xl md:text-7xl leading-[3.4]`}
            >
              & Developer
            </motion.div>
            <div
              className={`${rockyBilly.className} bg-gradient-to-b from-[#EA8E4B] to-[#FAED44] bg-clip-text text-transparent text-3xl md:text-7xl leading-[3.7]`}
            >
              & Developer
            </div>
          </div>
        </motion.div>
      </div>
      <div className="z-20 relative">
        <div className=" backdrop-blur-[80px] bg-black/40 border border-white/50 text-white  rounded-3xl shadow-2xl mx-4 md:p-6 p-5 flex flex-col items-center md:gap-[12px] gap-[8px]">
          <div
            className="flex flex-wrap md:w-150 md:text-xl font-normal text-neutral-300 text-center"
            style={{ fontFamily: "var(--font-geist-sans)" }}
          >
            Full-stack web applications and UI/UX design systems built with Next.js, TypeScript, and Figma.
          </div>
          <div className="flex mt-3 justify-center gap-[12px]">
            <AnimatedButton
              className={`md:text-md border-white border rounded-[12px] px-[12px] py-[8px] bg-black cursor-pointer`}
              href="https://www.linkedin.com/in/himanshuakabored/"
              text="Hire Me"
            />
            <AnimatedButton
              className={`md:text-md border-white border rounded-[12px] px-[12px] py-[8px] bg-black cursor-pointer`}
              onClick={() => setIsResumeModalOpen(true)}
              text="Download CV"
            />
          </div>
        </div>
      </div>
      {isResumeModalOpen && (
        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />
      )}
    </motion.div>
  );
};

export default About;
