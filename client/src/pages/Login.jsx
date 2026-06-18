import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login(){

  const navigate = useNavigate();

   const [userData,setUserData] = useState({

      email:"",
      password:"",

   });

   const handleLogin = async()=>{

   try{

      const response =
      await loginUser(userData);

      localStorage.setItem(
         "token",
         response.token
      );

      alert("Login successful");

      navigate("/dashboard");

   }

   catch(error){

      alert(error);

   }

};

   return(

      <div className="flex justify-center items-center h-screen">

         <div className="border p-5 rounded w-96">

            <h1 className="text-2xl mb-5">
               Login
            </h1>

            <input
               type="email"
               placeholder="Email"
               value={userData.email}
               onChange={(e)=>
                  setUserData({
                     ...userData,
                     email:e.target.value
                  })
               }
               className="border p-2 w-full mb-4"
            />

            <input
               type="password"
               placeholder="Password"
               value={userData.password}
               onChange={(e)=>
                  setUserData({
                     ...userData,
                     password:e.target.value
                  })
               }
               className="border p-2 w-full mb-4"
            />

            <button
               onClick={handleLogin}
               className="border px-4 py-2 rounded"
            >
               Login
            </button>

            <div className="mt-4">

            <p>
               Don't have an account?{" "}

               <Link
                  to="/register"
                  className="text-blue-500"
               >
                  Register
               </Link>

            </p>

         </div>

         </div>

      </div>

   );
}

export default Login;