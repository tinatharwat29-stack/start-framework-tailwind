import React from "react";

export default function About(){
  return (
    <section className="py-40 bg-teal-500 text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-4">ABOUT COMPONENT</h2>
        <div className="flex justify-center mb-8">
          <span className="w-20 h-1 bg-white rounded mr-3"></span>
          <span className="text-xl">★</span>
          <span className="w-20 h-1 bg-white rounded ml-3"></span>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
          <p>
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </p>

          <p>
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </p>
        </div>
      </div>
    </section>
  );
}
