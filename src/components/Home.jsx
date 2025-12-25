import React from "react";
import { motion } from "framer-motion";
import hero from "../assets/hero-CoQbYCWS.webp";
import Button1 from "./Button1";
import Button2 from "./Button2";
import { FiFolder, FiMail } from "react-icons/fi";
import Button3 from "./Button3";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import useVariant from "./useVariant";

function Home() {
  const { ref, inview, spanvariant, itemvariants, containervariant, pvariant } =
    useVariant();
  const text =
    "I build modem responsive and user-friendly web interfaces using the latest front-end technologies";
  return (
    <div id="home" name='home'>
    <motion.div
     variants={containervariant}
        ref={ref}
        initial="hidden"
        animate={inview ? "visible" : "hidden"}
    className="  md:pt-[170px]  lg:pt-[200px] pt-[130px] sm:pt-[140px] grid grid-cols-1 sm:grid-cols-2 lg:w-[85%] max-w-[1200px] w-[90%] mx-auto">
   
   
      <motion.div
      className="text-center sm:text-left "
       
      >
        <motion.span
          variants={itemvariants}
          style={{ boxShadow: "1px 1px  40px #5153CB79" }}
          className="bg-gradient-to-r from-[#4C467CD4] to-[#24034DDB] mb-5 text-[#6163E1DE] px-4 py-3 rounded-xl text-xs sm:text-sm xl:text-xl"
        >
          Ready to Innovate{" "}
        </motion.span>
        <motion.h1
          variants={itemvariants}
          className="  text-white  xl:text-7xl lg:text-5xl text-3xl sm:text-4xl font-bolder mt-[50px]"
        >
          Frontend <span className="sm:block developer inline-block bg-gradient-to-r from-[#484AD5FF] to-[#9FDDFCFF]  text-transparent bg-clip-text bg-size-[300%] ">Developer</span>
        </motion.h1>
        <motion.div className="" variants={itemvariants}>
          <motion.p
            variants={pvariant}
            initial="hidden"
            animate="visible"
            className="text-[#AAA7ACFF] mt-5 sm:w-[80%] px-4 sm:px-0  break-words sm:break-normal "
          >
            {text.split(" ").map((item, index) => {
              return (
                <motion.span
                  variants={spanvariant}
                  key={index}
                  className="ms-2 xl:text-xl lg:text-lg text-sm "
                >
                  {item}
                </motion.span>
              );
            })}{" "}
          </motion.p>
        </motion.div>
        <motion.div variants={itemvariants} className="lg:mt-[33px] mt-[20px] sm:text-left text-center">
          <Button1 props="React" />
          <Button1 props="Javascript" />
          <Button1 props="Tailwind" />
        </motion.div>
        <motion.div
          variants={itemvariants}
          className="hidden sm:flex md:mt-[60px] mt-[40px]  gap-[40px] justify-center sm:justify-start"
        >
          <Button2 dest='#portfolio' props="Projects" icon={<FiFolder />} />
          <Button2 dest='#contact' props="Contact" icon={<FiMail />} />
        </motion.div>
        <motion.div
          variants={itemvariants}
          className="flex gap-[30px] mt-[35px] lg:mt-[60px] justify-center sm:justify-start"
        >
          <Button3 dest="https://linkedin.com/in/asmaa-mohamed-886638221/" icon={<FaLinkedin />} />
          <Button3 dest="https://github.com/AsmaaMohamed2000" icon={<FaGithub />} />
          <Button3 dest="https://wa.me/201208837960" icon={<FaWhatsapp />} />
          <Button3 dest="mailto:asmaamohamedali56@gmail.com" icon={<MdEmail />} />
        </motion.div>
      </motion.div>
      {/* right side  */}
      <motion.div
      className=" "
  
      >
        <motion.div
          variants={itemvariants}
          className=" bg-[#8A8492FF]/20 sm:bg-transparent sm:mx-0 mx-auto mt-10 sm:mt-0 rounded-3xl   relative w-[200px] h-[270px] sm:w-[200px] sm:h-[270px]  md:w-[260px] md:h-[340px]  lg:w-[340px] lg:h-[440px] xl:w-[500px] xl:h-[600px]"
        >
        
          <img
            src={hero}
            alt=""
            className="absolute -top-[10%] sm:-top-[20%] xl:-top-[25%] w-full h-full object-contain  sm:scale-[1.2]  sm:left-[20%]   [transform:rotateY(180deg)]"
            style={{
              WebkitMaskImage: `url(${hero})`,
              maskImage: `url(${hero})`,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
            }}
          />

        
          <div
            className="absolute -top-[10%] sm:scale-[1.2] sm:-top-[20%] xl:-top-[25%] w-full h-full object-contain     sm:left-[20%]  [transform:rotateY(180deg)] bg-[#0D0017CC]/80 sm:bg-[#0D0017CC]"
            style={{
              WebkitMaskImage: `url(${hero})`,
              maskImage: `url(${hero})`,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
            }}
          ></div>
        </motion.div>
         <motion.div
          variants={itemvariants}
          className="flex sm:hidden  mt-[27px]  gap-[20px] justify-center sm:justify-start"
        >
          <Button2 props="Projects" icon={<FiFolder />} />
          <Button2 props="Contact" icon={<FiMail />} />
        </motion.div>
      </motion.div>

    </motion.div >
    </div>
  );
  
}

export default Home;
