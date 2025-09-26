import React from "react";
import "./skills.scss";
import { useRef } from "react";
import { motion, stagger, useInView } from "framer-motion";

const varients = {
  initial: {
    x: -500,

    opacity: 0,
  },
  animate: {
    x: 0,

    opacity: 1,
    transition: {
      duration: 1.5,
      staggerChildren: 0.1,
    },
  },
};

const Skills = () => {
  const ref = useRef();
  const isInView = useInView(ref, { margin: "-100px" });

  return (
    <motion.div
      className="skills"
      variants={varients}
      initial="initial"
      ref={ref}
      animate={"animate"}
    >
      <motion.div className="textContainer" variants={varients}>
        <p>
          Engineering solutions, <br />
          Not just software.
        </p>
        <hr />
      </motion.div>

      <motion.div className="titleContainer" variants={varients}>
        <div className="title">
          <img src="/skills.png" alt="" />
          <h1>
            <motion.b whileHover={{ color: "orange" }}>Skill </motion.b> Set
          </h1>
          <button
            onClick={() =>
              document
                .getElementById("projects")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            What I Do?
          </button>
        </div>
      </motion.div>
      <motion.div className="listContainer" variants={varients}>
        <div className="box">
          <img src="/java.png" alt="" />
          <h2>Java</h2>
        </div>
        <div className="box">
          <img src="/c++.png" alt="" />
          <h2>C++</h2>
        </div>
        <div className="box">
          <img src="/js.png" alt="" />
          <h2>JavaScript</h2>
        </div>
        <div className="box">
          <img src="/c.png" alt="" />
          <h2>C</h2>
        </div>
        <div className="box">
          <img src="/python.png" alt="" />
          <h2>Python</h2>
        </div>
        <div className="box">
          <img src="/figma.png" alt="" />
          <h2>Figma</h2>
        </div>
        <div className="box">
          <img src="/photoshop.png" alt="" />
          <h2>PhotoShop</h2>
        </div>
        <div className="box">
          <img src="/html.png" alt="" />
          <h2>HTML</h2>
        </div>
        <div className="box">
          <img src="/css-3.png" alt="" />
          <h2>CSS</h2>
        </div>
        <div className="box">
          <img src="/github.png" alt="" />
          <h2>GitHub</h2>
        </div>
        <div className="box">
          <img src="/linux.png" alt="" />
          <h2>Linux</h2>
        </div>
        <div className="box">
          <img src="/mysql.png" alt="" />
          <h2>My SQL</h2>
        </div>
        <div className="box">
          <img src="/mongoDB.png" alt="" />
          <h2>MongoDB</h2>
        </div>
        <div className="box">
          <img src="/devops.png" alt="" />
          <h2>DevOps</h2>
        </div>
        <div className="box">
          <img src="/physics.png" alt="" />
          <h2>React</h2>
        </div>
        <div className="box">
          <img src="/programing.png" alt="" />
          <h2>Node JS</h2>
        </div>
        <div className="box">
          <img src="/framer-motion.png" alt="" />
          <h2>Framer</h2>
        </div>
        <div className="box">
          <img src="/icons8-aws-logo-48.png" alt="" />
          <h2>AWS</h2>
        </div>
        <div className="box">
          <img src="/microservice.png" alt="" />
          <h2>Microservice</h2>
        </div>
        <div className="box">
          <img src="/browser.png" alt="" />
          <h2>REST API</h2>
        </div>
        <div className="box">
          <img src="/docker.png" alt="" />
          <h2>Docker</h2>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Skills;
