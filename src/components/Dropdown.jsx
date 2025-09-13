import React, { useEffect, useRef } from "react";

function Dropdown({ onClose, className, children }) {
  const dropdownRef = useRef(null);

  const handleClick = (event) => {
    // if click is outside dropdown, close it
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      onClose?.();
    }
  };

  useEffect(() => {
    // use mousedown so it fires before focus/click inside
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, []);

  return (
    <div
      ref={dropdownRef}
      className={`absolute right-0 top-full bg-white rounded-[3px] min-h-[40px] min-w-[80px] w-fit h-fit max-w-[250px] max-h-[390px] overflow-y-auto z-[5] scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 hover:scrollbar-thumb-gray-500 ${className || ""}`}
    >
      {children}
    </div>
  );
}

export default Dropdown;
