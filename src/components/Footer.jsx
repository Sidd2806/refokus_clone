import React from "react";

function Footer() {
  return (
    <div className="w-full">
      <div className=" max-w-screen-xl mx-auto py-10 flex gap-32">
        <div className="basis-1/2">
          <h1 className="text-[11.5rem] font-semibold leading-none tracking-tight">
            refokus.
          </h1>
        </div>
        <div className="basis-1/2 flex gap-4">
          <div className="basis-1/3">
            <h1 className="mb-10 text-zinc-400">Socials</h1>
            {["instagram", "twitter(x?)", "LinkedIn"].map((item, index) => (
              <a key={index} className="block mt-3 text-zinc-600 capitalize">{item}</a>
            ))}
          </div>
          <div className="basis-1/3">
            <h1 className="mb-10 text-zinc-400">Sitemao</h1>
            {["Home", "Work", "Carrier", "Contact"].map((item, index) => (
              <a key={index} className="block mt-3 text-zinc-600 capitalize">{item}</a>
            ))}
          </div>
          <div className="basis-1/2 flex flex-col items-end">
            <p className="mb-10 ">Refokus is pioneering digital agency driven by design and empowered by technology.</p>
            <img className="w-32" src="https://assets-global.website-files.com/5df3de8e749203dc3167a479/65369e818884afbae46a35fc_Webflow-badge.svg" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
