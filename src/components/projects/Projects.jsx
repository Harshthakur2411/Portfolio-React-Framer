import React from 'react';
import "./projects.scss";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { use } from 'react';
import { useRef } from 'react';
const items = [
    { id: 1, title: "Event-Management", img: "/event.jpg", des: "Create, manage, and customize events effortlessly with an interactive event management platform powered by HTML, CSS, JavaScript, and Bootstrap. Easily organize registrations, track schedules, and enhance attendee engagement with a responsive, user-friendly interface." },
    { id: 2, title: "Portfolio", img: "/portfo.jpg", des: "Showcase your work with a dynamic, animated portfolio built using React and Framer Motion. Engage visitors with smooth transitions and interactive effects." },
    { id: 3, title: "Currency Convert", img: "/currency.jpg", des: "Convert currencies instantly using a responsive currency converter powered by real-time API data." },
    { id: 4, title: "URL Shortner", img: "/url-short.jpg", des: "Create and manage shortened URLs effortlessly with a fast, reliable URL shortener project using API integration." },
    { id: 5, title: "Weather App", img: "/weather.jpg", des: "Get real-time weather updates with a sleek, responsive weather app using API data." }
];

const Single = ({ item }) => {
    const ref = useRef();
     const {scrollYProgress} = useScroll({target: ref,
        // offset:["start start","end start"],

     });
     const y  = useTransform(scrollYProgress, [0,1],[-300,300]);
    return (
        <section>
            <div className="container">
                <div className="wrapper">
                    <div className="imgcontainer"  ref={ref}>
                        <img src={item.img} alt="" />
                    </div>
                
                <motion.div className="textCont" style={{y}}>
                    <h2>{item.title}</h2>
                    <p>{item.des}</p>
                  <button>See Demo</button>  
                </motion.div>
                </div>
            </div>
        </section>
    )
}

const Projects = () => {

    const ref = useRef(); 

    const {scrollYProgress} = useScroll({target: ref, offset: ["end end", "start start"]});
    const scaleX = useSpring(scrollYProgress,{
        stiffness: 100,
        damping: 30,
     });
    return (
        <div className='projects' ref={ref}>
           <div className="progress">
            <h1>Featured Works</h1>
            <motion.div  style={{scaleX:scaleX}} className="progressBar"></motion.div>
            </div> 
            {items.map(item => (
                <Single item={item} key={item.id} />
            ))}
        </div>
    );
};

export default Projects;
