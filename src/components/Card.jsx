import React, { useState } from "react";
import { CheckSquare, Clock, MoreHorizontal, Trash2 } from "react-feather";
import Dropdown from "./Dropdown.jsx";
import CardInfo from "./CardInfo.jsx";

function Card(props) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const { id, title, date, tasks, labels } = props.card;

  const formatDate = (value) => {
    if (!value) return "";
    const d = new Date(value);
    if (!d) return "";

    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    const day = d.getDate();
    const month = months[d.getMonth()];
    return day + " " + month;
  };

  return (
    <>
      {showModal && (
        <CardInfo
          onClose={() => setShowModal(false)}
          card={props.card}
          boardId={props.boardId}
          updateCard={props.updateCard}
        />
      )}

      <div
        className="p-3 flex flex-col gap-3 bg-white rounded-xl shadow-sm cursor-pointer hover:shadow-md transition group"
        draggable
        onDragEnd={() => props.dragEnded(props.boardId, id)}
        onDragEnter={() => props.dragEntered(props.boardId, id)}
        onClick={() => setShowModal(true)}
      >
        {/* Card Top */}
        <div className="flex items-start">
          <div className="flex-1 flex flex-wrap gap-2 text-sm">
            {labels?.map((item, index) => (
              <span
                key={index}
                className="px-3 py-1 rounded-full text-white text-xs"
                style={{ backgroundColor: item.color }}
              >
                {item.text}
              </span>
            ))}
          </div>
          <div
            className="relative w-[30px] h-[20px] translate-x-3 opacity-0 group-hover:opacity-100 transition"
            onClick={(event) => {
              event.stopPropagation();
              setShowDropdown(true);
            }}
          >
            <MoreHorizontal className="cursor-pointer" />
            {showDropdown && (
              <Dropdown onClose={() => setShowDropdown(false)}>
                {/* 🔥 Sleek Delete Icon Button */}
                <button
                  className="flex items-center gap-1 text-red-500 hover:text-red-700 
                             hover:scale-110 transition-transform duration-200 px-2 py-1 rounded-md"
                  onClick={() => props.removeCard(props.boardId, id)}
                >
                  <Trash2 size={16} />
                  <span className="text-sm">Delete</span>
                </button>
              </Dropdown>
            )}
          </div>
        </div>

        {/* Title */}
        <div className="font-bold text-base leading-7">{title}</div>

        {/* Footer */}
        <div className="flex justify-between items-center">
          {date && (
            <p className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-black text-sm rounded-full">
              <Clock className="h-3 w-3" />
              {formatDate(date)}
            </p>
          )}
          {tasks && tasks?.length > 0 && (
            <p className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-black text-sm rounded-full">
              <CheckSquare className="h-3 w-3" />
              {tasks?.filter((item) => item.completed)?.length}/{tasks?.length}
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default Card;
