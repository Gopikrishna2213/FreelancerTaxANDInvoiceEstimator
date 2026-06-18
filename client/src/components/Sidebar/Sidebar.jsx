import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen border p-4">

      <h2 className="text-xl font-bold mb-4">
        Freelancer App
      </h2>

      <ul className="space-y-3">
        <li>
          <Link to="/">Dashboard</Link>
        </li>

        <li>
          <Link to="/income">Income</Link>
        </li>

        <li>
          <Link to="/invoice">Invoice</Link>
        </li>

        <li>
          <Link to="/settings">Settings</Link>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;