import React from "react";
import avatar from "../assets/avatar.svg";

export default function Home(){
  return (
    <section className="bg-teal-500 text-white pt-25 pb-30">
      <div className="container mx-auto px-6 text-center">
        <div className="mx-auto w-48 h-48 rounded-full bg-slate-800 flex items-center justify-center overflow-hidden mb-8">
          <img src={avatar} alt="avatar" className="w-40 h-40 object-cover" />
        </div>

        <h2 className="text-5xl font-extrabold mb-4">START FRAMEWORK</h2>

        <div className="flex justify-center items-center gap-6 mb-6">
          <span className="w-20 h-1 bg-white rounded"></span>
          <span className="text-xl">★</span>
          <span className="w-20 h-1 bg-white rounded"></span>
        </div>

        <p className="text-lg">Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </section>
  );
}
