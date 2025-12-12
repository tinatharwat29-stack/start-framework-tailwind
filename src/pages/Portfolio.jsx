import React, { useState } from "react";
import img1 from "../images/poert1.png";
import img2 from "../images/port2.png";
import img3 from "../images/port3.png";

const images = [img1, img2, img3, img1, img2, img3];

export default function Portfolio(){
  const [selected, setSelected] = useState(null);

  return (
    <>
      <section className="py-20 bg-white text-slate-800">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold mb-4">PORTFOLIO COMPONENT</h2>
          <div className="flex justify-center mb-8">
            <span className="w-20 h-1 bg-slate-700 rounded mr-3"></span>
            <span className="text-xl">★</span>
            <span className="w-20 h-1 bg-slate-700 rounded ml-3"></span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((src, idx) => (
              <div key={idx} className="rounded-lg overflow-hidden relative cursor-pointer" onClick={()=>setSelected(src)}>
                <img src={src} alt={`img-${idx}`} className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-black/0 hover:bg-teal-600/70 flex items-center justify-center transition">
                  <span className="text-white text-6xl opacity-0 hover:opacity-100">＋</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center" onClick={()=>setSelected(null)}>
          <div className=" p-4 rounded">
            <img src={selected} alt="large" className="w-130 h-auto" />
          </div>
        </div>
      )}
    </>
  );
}
