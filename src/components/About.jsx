import React from "react";
import { motion } from "framer-motion";
import useVariant from "./useVariant";
import { FiDownload, FiFolder } from "react-icons/fi";
import { FiAward } from "react-icons/fi";
import { FiBriefcase } from "react-icons/fi";
import cv from '../assets/CV.pdf'

import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import AboutCard from "./AboutCard";
function About() {
  console.log('about')
  const { itemvariants, containervariant } = useVariant();

  return (
    <div id="about" name="about" className="xl:pt-[160px] pt-[120px]">
      <motion.div
        variants={containervariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.8, once: true }}
      >
        <motion.h2
          className=" text-center  text-3xl sm:text-4xl xl:text-5xl  "
          variants={itemvariants}
        >
          <p className="bg-gradient-to-r from-[#A195F5F6] to-[#1D7093DB] inline-block  bg-clip-text text-transparent">About Me</p>
          
        </motion.h2>
        <motion.p
          className="w-[200px] mx-auto sm:mx-0 sm:w-[100%] text-center mt-4 xl:mt-5 sm:text-md lg:text-lg xl:text-xl text-[#CAC8CDFF]/80"
          variants={itemvariants}
        >
          Building Interactive User Experiences
        </motion.p>
        <div className=" grid grid-cols-1 md:grid-cols-2 items-center gap-[70px] lg:gap-[120px] xl:gap-[170px] mx-auto md:w-[90%] w-[88%] xl:w-[85%] mt-18 sm:mt-20 lg:mt-24">
          <motion.div className=" ">
            <motion.h2
              variants={itemvariants}
              className="text-2xl sm:text-3xl   xl:text-5xl lg:text-4xl  bg-gradient-to-r from-[#A195F5F6] to-[#1D7093DB] inline-block  bg-clip-text text-transparent  "
            >
              Hello, I'm{" "}
            </motion.h2>
            <motion.h2
              variants={itemvariants}
              className="text-2xl sm:text-3xl  xl:text-5xl lg:text-4xl mt-2 font-bolder text-[#DED8E4FF] "
            >
              Asmaa Mohamed{" "}
            </motion.h2>
            <motion.p
              variants={itemvariants}
              className=" mt-5 text-[13px] sm:text-sm xl:text-lg lg:text-md font-bolder text-[#DBCCF3FF]/60"
            >
              {" "}
              A Front-End Developer passionate about creating modern and
              interactive web experiences. I enjoy turning ideas into smooth,
              responsive interfaces using HTML, CSS, JavaScript,Bootstrap,
              Tailwind, and React. Always eager to learn new technologies and
              improve my skills. Check out my projects or get in touch to
              collaborate!
            </motion.p>
            <motion.div className="flex gap-[17px] sm:gap-[20px] lg:gap-[30px] xl:gap-[40px]">
              <motion.a href={cv} download
                variants={itemvariants}
                className=" bg-gradient-to-r from-[#3828A1D3] to-[#25336BF3] mt-12 flex [white-space:nowrap] rounded-xl items-center justify-center gap-2 sm:gap-3  xl:gap-4 xl:text-xl lg:text-lg px-3 lg:px-5 xl:px-8 py-3 text-[13px] sm:text-sm text-[#ECEAEEFF]"
              >
                <FiDownload /> Download CV
              </motion.a>
              <motion.a href='#portfolio'
                variants={itemvariants}
                className="shadow-[1px_1px_30px_#170685FF]  [white-space:nowrap] bg-[#07012DFF] mt-12 flex items-center justify-center rounded-xl gap-2  sm:gap-3  xl:gap-4 xl:text-xl lg:text-lg text-[13px] sm:text-sm px-3 lg:px-5 xl:px-8 py-3 text-[#ECEAEEFF]"
              >
                <FiFolder /> View Projects
              </motion.a>
            </motion.div>
          </motion.div>
          <motion.div className="mt-1  md:mt-3 flex  flex-wrap md:flex-col md:items-end gap-[17px]">
            <AboutCard
              variants={itemvariants}
              p1="Projects"
              iconfont={"text-lg"}
              p2="Showcasing My Work"
              count={3}
              icons={[<FaAngleLeft />, <FaAngleRight />]}
            />
            <AboutCard
              variants={itemvariants}
              p1="Certificates"
              iconfont={"text-xl"}
              p2="Professional Achievements"
              count={1}
              icons={[<FiAward />, ""]}
            />
            <AboutCard
              variants={itemvariants}
              p1="Tech Skills"
              iconfont={"text-xl"}
              p2="Internship Experience"
              count={10}
              icons={[<FiBriefcase />, ""]}
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default About;
