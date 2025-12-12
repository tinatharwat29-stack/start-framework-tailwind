import React from "react";

export default function Contact(){
  return (
    <section className="py-20">
      <div className="container mx-auto px-6 max-w-xl">
        <h2 className="text-3xl font-extrabold text-center mb-6">CONATCT SECTION</h2>

        <form className="space-y-6">
          <input className="w-full border-b border-slate-300 py-2 px-1" placeholder="userName" />
          <input className="w-full border-b border-slate-300 py-2 px-1" placeholder="userAge" />
          <input className="w-full border-b border-slate-300 py-2 px-1" placeholder="userEmail" />
          <input className="w-full border-b border-slate-300 py-2 px-1" placeholder="userPassword" />
          <button className="bg-teal-500 text-white px-6 py-2 rounded">send Message</button>
        </form>
      </div>
    </section>
  );
}
