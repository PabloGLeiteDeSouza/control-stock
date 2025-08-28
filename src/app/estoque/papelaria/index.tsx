import Dashboard from "@/components/dashboard";
import { FaMagnifyingGlass, FaPlus } from "react-icons/fa6";
import { Link } from "react-router";

const PapelariaEstoquePage: React.FC = () => {
  return (
    <Dashboard>
      <div>
        <div>
          <div className="breadcrumbs text-sm pt-0">
            <ul>
              <li><Link to="/estoque">Estoque</Link></li>
              <li><Link to="/estoque/papelaria">Papelaria</Link></li>
            </ul>
          </div>
          <div className="w-full">
            <div>
              <h1 className="text-2xl font-bold mb-4">Itens</h1>
              <div className="w-full flex flex-row justify-between items-center mb-4">
                <form action="" className="w-full max-w-xs">
                  <label className="input w-full">
                    <FaMagnifyingGlass />
                    <input type="search" required placeholder="Search" />
                  </label>
                </form>
                <Link to="/estoque/papelaria/item/cadastrar" className="btn btn-primary">
                  <FaPlus />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Dashboard>
  );
}

export default PapelariaEstoquePage;