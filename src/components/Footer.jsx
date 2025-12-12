import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGlobe } from "react-icons/fa";


export default function Footer(){
  return (
    <>
      <section className="bg-slate-700 text-white py-16">
        <div className="container mx-auto px-25 grid grid-cols-1 md:grid-cols-3 gap-50 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold mb-4">LOCATION</h3>
            <p>2215 John Daniel Drive<br/>Clark, MO 65243</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">AROUND THE WEB</h3>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
                <FaFacebookF className="text-white text-lg" />
               </a>

              <a href="#" className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
               <FaTwitter className="text-white text-lg" />
              </a>

              <a href="#" className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
               <FaLinkedinIn className="text-white text-lg" />
               </a>

             <a href="#" className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
              <FaGlobe className="text-white text-lg" />
            </a>
            </div>

          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">ABOUT FREELANCER</h3>
            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-6">
        <div className="container mx-auto text-center">Copyright © Your Website 2021</div>
      </footer>
    </>
  );
}
