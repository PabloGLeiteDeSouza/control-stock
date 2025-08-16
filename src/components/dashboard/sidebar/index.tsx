import { useAppValues } from "@/hooks/app";
import React from "react";
import { FaBars, FaHouse } from "react-icons/fa6";

const Sidebar: React.FC = () => {
    const { isOpen, setIsOpen } = useAppValues();
  return (
    <ul className={`menu bg-base-200 rounded-box gap-2.5 ${isOpen ? "w-56" : "min-w-16"}`}>
        <li>
            <button className="tooltip tooltip-right flex flex-row gap-2.5 items-end" data-tip="Menu" onClick={() => setIsOpen((s) => !s)} type="button">
                <FaBars className="h-5 w-5" />
                {isOpen && "Menu"}
            </button>
        </li>
      <li>
        <a className="tooltip tooltip-right flex flex-row gap-2.5 items-end" data-tip="Home">
          <FaHouse className="h-5 w-5" />
          {isOpen && "Home"}
        </a>
      </li>
      <li>
        <a className="tooltip tooltip-right flex flex-row gap-2.5 items-end" data-tip="Details">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </a>
      </li>
      <li>
        <a className="tooltip tooltip-right" data-tip="Stats">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        </a>
      </li>
    </ul>
  );
};

export default Sidebar;