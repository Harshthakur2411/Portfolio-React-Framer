import React from "react";
import "./navbar.scss";
import { motion } from "framer-motion";
import Sidebar from "../sidebar/Sidebar";

const Navbar = () => {
  return (
    <div className="navbar">
      {/*sidebar*/}
      <Sidebar />
      <div className="wrapper">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{
            background: "linear-gradient(90deg, #A259FF, #00E0FF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "bold",
            fontSize: "1.5rem",
            letterSpacing: "2px",

            
          }}
         
        >
          H._ENG
        </motion.span>

        <div className="social">
          <a href="https://www.facebook.com/harshit.thakur.501598">
            <img src="/facebook.png" alt="" />
          </a>
          <a href="https://www.instagram.com/thakur_harsh.__/">
            <img src="/instagram.png" alt="" />
          </a>
          <a href="https://github.com/Harshthakur2411">
            <img src="/github.png" alt="" />
          </a>
          <a href="https://www.linkedin.com/in/harshit-singh-126656277/">
            <img src="/linkedin.png" alt="" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
