import React, { useState } from "react";
import { motion } from "framer-motion";
import useVariant from "./useVariant";
import { useForm } from "react-hook-form";
import emailjs from "emailjs-com";
import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
function Contact() {
  console.log('contact')
  const [status, setStatus] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const { containervariant, itemvariants } = useVariant();
  const onSubmit = (data) => {
    setStatus("Sending...");

    emailjs
      .send("service_4qv4ty7", "template_nqnkn62", data, "LpWoPihqVR9mnLS31")
      .then(() => {
        setStatus("Message Sent Successfully ✔️");
        reset();
      })
      .catch(() => setStatus("Failed to Send ❌"));
  };
  return (
    <div className=" pt-[90px] sm:pt-[120px]   lg:pt-[160px] xl:pt-[250px] " id="contact" name='contact'>
      <motion.div
        variants={containervariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.8, once: true }}
      >
        <motion.h2
          className=' text-center text-3xl sm:text-4xl xl:text-5xl '

          variants={itemvariants}
        >
          <p className=" inline-block   bg-gradient-to-r from-[#A195F5F6] to-[#1D7093DB] text-transparent bg-clip-text">
             Contact Me   
          </p>
         
        </motion.h2>

        <motion.p
          className='w-[80%] mx-auto sm:w-[60%]  md:w-[50%] text-center mt-5 text-[13px] xl:mt-7 sm:text-md lg:text-lg xl:text-xl text-[#CAC8CDFF]/80'
          variants={itemvariants}
        >
          Got a question? Send me a message. and i'll get back to you soon
        </motion.p>
        <div className="mt-20 w-[90%] lg:w-[85%] mx-auto flex flex-col md:flex-row gap-[1rem] lg:gap-[3rem] xl:gap-[5rem] justify-center  ">
          <motion.div  variants={itemvariants} className="formDiv sm:w-[68%] mx-auto md:mx-0 md:w-fit  flex-1 xl:flex-3 max-w-[750px] h-fit bg-[#CDCEE2FF]/10 px-4 sm:px-6 py-6 rounded-3xl">
            <form action="" onSubmit={handleSubmit(onSubmit)}>
              <h3 className="text-[#7E96CFFF] font-bolder text-xl lg:text-3xl ">
                Get in Touch{" "}
              </h3>
              <p className=" w-[90%] mt-3 text-sm lg:text-lg xl:text-xl text-[#CAC8CDFF]/80">
                Have something to discuss? Send me a message and let's talk{" "}
              </p>
              <input
                {...register("name", { required: "Name is required" })}
                className={`outline-none mt-10 text-[#CAC8CDFF]/80 w-[100%] lg:px-5 lg:py-4 px-3 py-2 rounded-2xl text-lg lg:text-2xl  border-0 bg-[#8290C7FF]/20 ${
                  errors.message ? "border-red-500" : ""
                }`}
                type="text"
                placeholder="Your Name"
              />
              {errors.name && (
                <p className="text-red-600 text-md mt-1">
                  {errors.name.message}
                </p>
              )}
              <input
                {...register("email", { required: "Email is required" })}
                className={`outline-none mt-5 text-[#CAC8CDFF]/80 w-[100%] lg:px-5 lg:py-4 px-3 py-2 rounded-2xl text-lg lg:text-2xl  border-0 bg-[#8290C7FF]/20 ${
                  errors.message ? "border-red-500" : ""
                }`}
                type="email"
                placeholder="Your Email"
              />
              {errors.name && (
                <p className="text-red-600 text-md mt-1">
                  {errors.name.message}
                </p>
              )}
              <textarea
                {...register("message", { required: "Message is required" })}
                className={`outline-none mt-5 text-[#CAC8CDFF]/80 w-[100%] lg:px-5 lg:py-4 px-3 py-2 rounded-2xl text-lg lg:text-2xl   border-0 bg-[#8290C7FF]/20 ${
                  errors.message ? "border-red-500" : ""
                }`}
                placeholder="Your Message "
                rows={4}
              />
              {errors.name && (
                <p className="text-red-600 text-md mt-1">
                  {errors.name.message}
                </p>
              )}
              <button
                type="submit"
                className="outline-none mt-5 text-[#D5D5E0FF] font-bold w-[100%] px-3 py-2 lg:px-5 lg:py-3 cursor-pointer rounded-2xl text-md sm:text-lg lg:text-2xl  border-0  bg-gradient-to-r from-[#0A1B5CDE] to-[#2F4392DE]"
              >
                Send Message
              </button>
            {!errors.name&&(  <p className="mt-6 text-white/70 text-sm sm:text-md lg:text-lg ">{status}</p>)}
            </form>
          </motion.div>

          <motion.div  variants={itemvariants} className="xl:flex-2 h-fit flex flex-col  sm:ps-6 py-6  ">
            <h3 className="text-[#7E96CFFF] font-bolder text-xl lg:text-2xl  xl:text-3xl ">
              Connect With Me{" "}
            </h3>
       
            <p className="mt-6 text-[#B6B8D3FF] ps-3 sm:ps-5 text-md lg:text-xl  xl:text-2xl   flex  gap-3 items-center ">
               <AiOutlineMail color=" #B6B8D3FF"  />
             Email
            </p>
            <a
              target="_blank"
              href="mailto:asmaamohamedali56@gmail.com"
              className=" text-[#5F90FCFF]  text-md  lg:text-lg xl:text-2xl  w-fit  "
            >
              <span className=" ms-8 mt-1 sm:ms-10  lg:ms-16 block w-fit "> asmaamohamedali56@gmail.com</span>
            </a>
                 <p className="mt-6  text-[#B6B8D3FF]   ps-3 sm:ps-5 text-md lg:text-xl  xl:text-2xl   flex  gap-3 items-center ">
               <AiOutlineMail color="#B6B8D3FF"  />
             Phone
            </p>
            <a
              target="_blank"
              href="tel:+201208837960"
              className=" text-[#5F90FCFF]    w-fit text-md  lg:text-lg xl:text-2xl  "
            >
              <span className="ms-8 mt-3 sm:ms-10 lg:ms-16 block w-fit"> 01208837960</span>
            </a>
                    <p className="mt-6  text-[#B6B8D3FF] text-lg] ps-3 sm:ps-5 text-md lg:text-xl  xl:text-2xl   flex  gap-3 items-center ">
              <FaWhatsapp color="#B6B8D3FF"  />
             Whatsapp
            </p>
            <a
              target="_blank"
              href="https://wa.me/201208837960"
              className=" text-[#5F90FCFF] w-fit text-md  lg:text-lg xl:text-2xl   "
            >
              <span className=" ms-8 mt-3 sm:ms-10 lg:ms-16 block w-fit">  +201208837960</span>
            </a>
            <div >
              <p className="mt-8  text-[#C5D4F7FF]  ps-5  text-xl  lg:text-2xl ">Follow Me </p>
           <div className="flex ps-12 gap-7">
               <a
              target="_blank"
              href="https://github.com/AsmaaMohamed2000"
              className="mt-6  bg-gradient-to-r from-[#0F267EDE] to-[#415BC1DE]  lg:px-3 lg:py-3 px-2 py-2   rounded-full text-lg sm:text-xl lg:text-2xl   flex   items-center   "
            >
              <FaGithub color="#C8C9CDFF" />
            </a>
         
            <a
              target="_blank"
              href="https://linkedin.com/in/asmaa-mohamed-886638221/"
              className="mt-6 bg-gradient-to-r from-[#0F267EDE] to-[#415BC1DE]  lg:px-3 lg:py-3 px-2 py-2    rounded-full text-lg sm:text-xl lg:text-2xl   flex   items-center   "
            >
              <FaLinkedin color="#C8C9CDFF"  />
             
            </a>

           </div>
            </div>
         
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default Contact;


