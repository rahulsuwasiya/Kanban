import React, { useState } from "react";
import { MoreHorizontal, Trash2 } from "react-feather";

import Card from "./Card.jsx";
import Dropdown from "./Dropdown.jsx";
import Editable from "./Editable.jsx";

function Board(props) {
  const [showDropdown, setShowDropdown] = useState(false);

  // ✅ handle board deletion
  const handleRemoveBoard = () => {
    if (props.removeBoard) {
      props.removeBoard(props.board?.id); // pass board id
    }
    setShowDropdown(false);
  };

  return (
    <div className="min-w-[290px] w-[290px] max-h-full basis-[290px] flex flex-col gap-5">
      {/* Header */}
      <div className="flex justify-between items-center">
        <p className="font-bold text-base flex gap-1 items-center">
          {props.board?.title}
          <span className="text-[#919191]">
            {props.board?.cards?.length || 0}
          </span>
        </p>

        {/* Three dots menu */}
        <div className="relative">
          <button
            type="button"
            aria-label="Open board menu"
            className="cursor-pointer p-1 rounded-full hover:bg-gray-100 transition"
            onClick={(e) => {
              e.stopPropagation();
              setShowDropdown((prev) => !prev);
            }}
          >
            <MoreHorizontal />
          </button>

          {showDropdown && (
            <Dropdown
              class="shadow-lg rounded-xl p-3 w-[180px] bg-white cursor-default z-50"
              onClose={() => setShowDropdown(false)}
            >
              {/* 🔥 Fancy Delete Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveBoard();
                }}
                className="flex items-center gap-2 w-full px-3 py-2 text-red-600 font-medium 
                          hover:bg-red-50 hover:text-red-700 rounded-lg transition-all duration-200"
              >
                <Trash2 size={18} /> Delete Board
              </button>
            </Dropdown>
          )}
        </div>
      </div>

      {/* Cards */}
      <div className="bg-[#f8f8f8] p-2.5 rounded flex flex-col gap-2.5 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 hover:scrollbar-thumb-gray-500">
        {props.board?.cards?.map((item) => (
          <Card
            key={item.id}
            card={item}
            boardId={props.board.id}
            removeCard={props.removeCard}
            dragEntered={props.dragEntered}
            dragEnded={props.dragEnded}
            updateCard={props.updateCard}
          />
        ))}

        <Editable
          text="+ Add Card"
          placeholder="Enter Card Title"
          displayClass="bg-white text-black rounded-[10px] shadow-[1px_1px_0_1px_rgba(0,0,0,0.12)] w-full text-center"
          editClass="bg-white rounded-[10px] p-2.5"
          onSubmit={(value) => props.addCard(props.board?.id, value)}
        />
      </div>
    </div>
  );
}

export default Board;
