import React from "react";

const Inputs = ({ type, placeholder, text, markImportant }) => {
  return (
    <>
      <div className="relative border-2 border-gray-300 rounded-md">
        <div className="bg-[#f7f8f9] absolute -top-4 left-3 w-24 text-[#6C25FF]">
          {" "}
          <span className="text-xs">{text}</span>
          {markImportant ? (
            <>
              <span className="text-red-500 text-xs">*</span>
            </>
          ) : (
            <></>
          )}
        </div>
        <input
          type={type}
          placeholder={placeholder}
          className="w-full px-2 py-3 bg-[#f7f8f9] text-sm font-light focus:outline-[#6C25FF]"
        />
      </div>
    </>
  );
};

export default Inputs;
