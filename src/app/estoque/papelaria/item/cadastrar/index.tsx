import Dashboard from "@/components/dashboard";
import FormCadastrarItemPapelaria from "@/components/forms/create/papelaria/item";;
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
            <FormCadastrarItemPapelaria />
          </div>
        </div>
      </div>
    </Dashboard>
  );
}

export default PapelariaEstoquePage;