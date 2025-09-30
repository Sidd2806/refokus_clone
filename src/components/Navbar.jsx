import React from "react";
import Button from "./Button";

function Navbar() {
  return (
    <div className="font-regular max-w-screen-xl py-6  mx-auto flex items-center justify-between border-b-[1px] border-zinc-700">
      <div className="nleft flex items-center">
        <img
          src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg"
          alt=""
        />
        <div className="links flex gap-18 ml-20 ">
          {["Home", "Work", "Culture", "", "News"].map((elem, index) =>
            elem.length === 0 ? (
              <span key={index} className="w-[2px] h-6 bg-zinc-600" />
            ) : (
              <a key={index} className="text-sm flex items-center gap-1">
                {index === 1 && (
                  <span
                    style={{ boxShadow: "0 0 0.45em #00FF19" }}
                    className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"
                  ></span>
                )}
                {elem}{" "}
              </a>
            )
          )}
        </div>
      </div>
      <div>
        <Button />
      </div>
    </div>
  );
}

export default Navbar;
