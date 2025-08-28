import { useAppValues } from "@/hooks/app";
import React from "react";
import {
  FaBars,
  FaBook,
  FaBox,
  FaChair,
  FaDesktop,
  FaHouse,
  FaLock,
  FaPlug,
  FaPlus,
} from "react-icons/fa6";
import { Link } from "react-router";

const Sidebar: React.FC = () => {
  const { isOpen, setIsOpen } = useAppValues();
  return (
    <ul
      className={`menu bg-base-200 rounded-box gap-2.5 ${
        isOpen ? "w-56" : "min-w-16"
      }`}
    >
      <li>
        <button
          className="tooltip tooltip-right flex flex-row gap-2.5 items-end"
          data-tip="Menu"
          onClick={() => setIsOpen((s) => !s)}
          type="button"
        >
          <FaBars className="h-5 w-5" />
          {isOpen && "Menu"}
        </button>
      </li>
      <li>
        <Link
          to="/"
          className="tooltip tooltip-right flex flex-row gap-2.5 items-end"
          data-tip="Home"
        >
          <FaHouse className="h-5 w-5" />
          {isOpen && "Home"}
        </Link>
      </li>
      {isOpen ? (
        <>
          <li>
            <details>
              <summary>
                <FaBox className="h-5 w-5" />
                {isOpen && "Estoque"}
              </summary>
              <ul>
                <li>
                  <Link
                    to="/estoque/papelaria"
                    className="flex flex-row gap-2.5 items-center"
                  >
                    <FaBook />
                    Papelaria
                  </Link>
                </li>
                <li>
                  <Link
                    to="/estoque/informatica"
                    className="flex flex-row gap-2.5 items-center"
                  >
                    <FaDesktop />
                    Informática (T.I)
                  </Link>
                </li>
                <li>
                  <Link
                    to="/estoque/segurança"
                    className="flex flex-row gap-2.5 items-center"
                  >
                    <FaLock />
                    Segurança
                  </Link>
                </li>
                <li>
                  <Link
                    to="/estoque/eletrica"
                    className="flex flex-row gap-2.5 items-center"
                  >
                    <FaPlug />
                    Elétrica
                  </Link>
                </li>
                <li>
                  <Link
                    to="/estoque/mobilia"
                    className="flex flex-row gap-2.5 items-center"
                  >
                    <FaChair />
                    Mobilia
                  </Link>
                </li>
              </ul>
            </details>
          </li>
        </>
      ) : (
        <>
          <div className="dropdown dropdown-right">
            <li>
              <div
                tabIndex={0}
                role="button"
                className="tooltip tooltip-right flex flex-row gap-2.5 items-end"
                data-tip="Estoque"
              >
                <FaBox className="h-5 w-5" />
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
              >
                <li>
                  <Link
                    to="/estoque/papelaria"
                    className="flex flex-row gap-2.5 items-center"
                  >
                    <FaBook />
                    Papelaria
                  </Link>
                </li>
                <li>
                  <Link
                    to="/estoque/informatica"
                    className="flex flex-row gap-2.5 items-center"
                  >
                    <FaDesktop />
                    Informática (T.I)
                  </Link>
                </li>
                <li>
                  <Link
                    to="/estoque/segurança"
                    className="flex flex-row gap-2.5 items-center"
                  >
                    <FaLock />
                    Segurança
                  </Link>
                </li>
                <li>
                  <Link
                    to="/estoque/eletrica"
                    className="flex flex-row gap-2.5 items-center"
                  >
                    <FaPlug />
                    Elétrica
                  </Link>
                </li>
                <li>
                  <Link
                    to="/estoque/mobilia"
                    className="flex flex-row gap-2.5 items-center"
                  >
                    <FaChair />
                    Mobilia
                  </Link>
                </li>
              </ul>
            </li>
          </div>
        </>
      )}
    </ul>
  );
};

export default Sidebar;
