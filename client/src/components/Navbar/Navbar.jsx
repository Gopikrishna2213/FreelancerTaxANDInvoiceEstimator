import { useNavigate } from "react-router-dom";

function Navbar(){

   const navigate = useNavigate();

   const handleLogout = ()=>{

      localStorage.removeItem("token");

      navigate("/");

   };

   return(

      <div className="flex justify-between p-4 border">

         <h2>Freelancer Dashboard</h2>

         <button
            onClick={handleLogout}
            className="border px-4 py-2 rounded"
         >
            Logout
         </button>

      </div>

   );

}

export default Navbar;