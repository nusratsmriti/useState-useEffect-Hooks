import React from "react";

export default function Card({ user }) {
  const { image, name, title, about, email, phone } = user;
  return (
    <>
      <div className="bg-[#e9eced] rounded-xl p-2 lg:py-6 text-center flex flex-col justify-center items-center ">
        
          <img src={image} className="w-25" alt="" />
        
        <div>
          <h1 className="lg:text-[30px] text-[20px] font-extrabold text-[#081537] pt-1">
            Hi, i'm <span className="text-[#31818b]">{name}</span>
          </h1>
          <p className="text-[18px] text-[#0c0122] font-semibold">{title}</p>
          <hr className="text-[#31818b] mx-10 mt-4 opacity-35" />
          <p className="text-[15px] text-[#535554cd] p-6 lg:h-20 ">{about}</p>
          <div className=" text-white  bg-[#31818b] flex flex-col lg:flex-row  gap-2 text-[13px] p-2 rounded mx-5 my-2 justify-center items-center">
            <p className=" ">email: {email} </p>

            <p>phone:{phone}</p>
          </div>
        </div>
      </div>
    </>
  );}
