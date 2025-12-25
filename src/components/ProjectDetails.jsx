import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import grocery from "../assets/grocefy.webp";
import { FiExternalLink } from "react-icons/fi";
import { FaGithub ,FaArrowLeft } from "react-icons/fa";
import pro2 from '../assets/pro2.webp'


function ProjectDetails() {
  const { id } = useParams();
  const filtered = details.find((item) => item.id === Number(id));

  return (
    <section className="pb-13">
      
      <div className="mt-36 w-[90%] grid sm:grid-cols-2 gap-14  lg:max-w-[1200px] mx-auto">
        <div >
           
          <h2 className="lg:text-4xl sm:text-3xl text-2xl font-[700] text-[#D5D5EBFF]">
            {filtered.title}
          </h2>
          <p className="text-[#BEBED5FF] mt-6 text-sm lg:text-md w-[90%]">
            {filtered.desc}
          </p>
          <div className="flex gap-7">
            <a
              href={filtered.demo}
              target="_blanck"
              className=" bg-gradient-to-r from-[#3828A1D3] to-[#1C3854F3] mt-12 flex [white-space:nowrap] rounded-xl items-center justify-center gap-2 sm:gap-3  xl:gap-4  lg:text-lg px-3 lg:px-5 xl:px-8 py-2 text-[13px] sm:text-sm text-[#ECEAEEFF]"
            >
              <FiExternalLink /> Live Demo
            </a>
            <a
              href={filtered.github}  target="_blanck"
              className="shadow-[1px_1px_30px_#170685FF]  [white-space:nowrap] bg-[#07012DFF] mt-12 flex items-center justify-center rounded-xl gap-2  sm:gap-3  xl:gap-4 lg:text-lg text-[13px] sm:text-sm px-3 lg:px-5 xl:px-8 py-2 text-[#ECEAEEFF]"
            >
              <FaGithub /> Github
            </a>
          </div>
          <div className="mt-10">
            <h3 className="sm:text-3xl text-2xl font-[600] text-[#D5D5EBFF]">Technologies Used</h3>
       <div className="mt-4  w-[90%]">
       {filtered.techs?.split(' ').map(item=>(
         <button key={item} className="text-[#A7BEF8FF] lg:px-4 px-3 mt-5   rounded-lg text-sm lg:text-md me-4  py-1  bg-gradient-to-r from-[#6049F974] to-[#170246DB]">{item}</button>
       ))}
       </div>
          </div>
        </div>
        <div >
<div className="lg:w-[70%] w-[90%]  rounded-lg overflow-hidden">
    <img className="w-full h-full object-cover" src={filtered.img} alt="" />
</div>
<div className="mt-6">
    <h3 className="text-3xl font-[600] text-[#D5D5EBFF]">Features</h3>
    <ul className="">
        {filtered.features?.split('#').map(item=>(
            <li key={item} className="text-[#BEBED5FF] l flex items-center mt-4 text-sm lg:text-md w-[90%]">
                <span className="text-3xl me-3">•</span>
                <span className="">{item}</span></li>
        ))}
    </ul>
</div>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetails;

const details = [
  {
    id: 1,
    title: "Organic Grocery Store - React Project",
    desc: "This is a modern React e-commerce application for an organic grocery store , Users can browse products, filter by categories, add items to the cart, manage their favorites, and handle authentication using Firebase.",
    github: "https://github.com/AsmaaMohamed2000/Grocery_Store",
    demo: "https://grocery-store-3b694.web.app/",
    techs: "React.js Tailwind-CSS Firebase SweetAlert2 Swiper css Vite",
    features:'Responsive Layout: Optimized for mobile, tablet, and desktop. # Shopping Cart: Add, remove, and adjust quantity with total price calculation. # Favorites List: Add/remove products from favorites. # User Authentication: Sign up, log in, password reset using Firebase. # Notifications: SweetAlert2 notifications for actions.',
    img: grocery,
  },
    {
    id: 2,
    title: "HomeStyle E-Commerce Project - Js-Project",
    desc: "HomeStyle is a simple front-end e-commerce web application built with HTML, CSS, JavaScript, and Bootstrap. It allows users to register, login, browse products, add products to a shopping cart, and save favorite items. This project uses LocalStorage to store user information, cart items, and favorites .",
    github: "https://github.com/AsmaaMohamed2000/project4",
    demo: "https://asmaamohamed2000.github.io/project4/",
    techs: "HTML5 CSS3 Bootstrap JavaScript-(ES6)",
    features:'User Authentication: Register new users and log in .#Product Management: Display all products, search by name or category, and add products to the cart or favourites.  #Shopping Cart & Favourites: Manage the cart and favourite items for each user with automatic updates of total count and price. # Responsive Design: Fully responsive layout that works on all screen sizes, from desktops to mobile devices, enhancing user experience.',
    img:pro2,
  },
];