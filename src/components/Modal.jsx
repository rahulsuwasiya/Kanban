import React from "react";

function Modal({ onClose, children }) {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-20"
      onClick={() => (onClose ? onClose() : "")}
    >
      <div
        className="bg-white rounded-md shadow-xl max-h-[95vh] overflow-y-auto custom-scroll p-6"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export default Modal;
