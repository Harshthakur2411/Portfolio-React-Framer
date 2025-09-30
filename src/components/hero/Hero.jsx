import React from "react";
import "./hero.scss";
import { delay, motion, stagger } from "framer-motion";

const textVarints = {
  initial: {
    x: -500,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.1,
      ease: "easeInOut",
    },
  },
  scrollButton: {
    opacity: 0,
    y: 10,
    transition: {
      duration: 2,
      repeat: Infinity,
    },
  },
};
const slideVarints = {
  initial: {
    x: 0,
  },
  animate: {
    x: "-220%",

    transition: {
      repeat: Infinity,
      repeatType: "mirror",
      duration: 20,
      delay: 1,
    },
  },
};
const Hero = ({ projectsRef, contactRef }) => {
  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

const Hero = () => {
  return (
    <div className="hero">
      <div className="wrapper">
        <motion.div
          variants={textVarints}
          className="textContainer"
          initial="initial"
          animate="animate"
        >
          <motion.h2 variants={textVarints}>HARSHIT THAKUR</motion.h2>
          <motion.h1 variants={textVarints}>
            Software Engineering Student
          </motion.h1>
          <motion.div variants={textVarints} className="btn">
            <motion.button  variants={textVarints}  onClick={() => scrollToSection(projectsRef)>See My Work</motion.button>
            <motion.button
              variants={textVarints}
              onClick={() => scrollToSection(contactRef)}
              
            >
              Contact Me
            </motion.button>
          </motion.div>
          <motion.img
            variants={textVarints}
            animate="scrollButton"
            src="/scroll.png"
            alt=""
          />
        </motion.div>
      </div>
      <motion.div
        className="slidingTextContainer"
        variants={slideVarints}
        initial="initial"
        animate="animate"
      >
        DevOps mindset, developer’s creative heart.
      </motion.div>
      <div className="imageContainer">
        <img src="/Hero.png" alt="" />
      </div>
    </div>
  );
};

export default Hero;
