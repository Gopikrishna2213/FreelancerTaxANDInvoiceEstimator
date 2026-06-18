import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [userData,setUserData] = useState({
        name:"",
        email:"",
        password:""
    });

    const handleRegister = async () => {
   try {
      console.log("Sending:", userData);

      const response = await registerUser(userData);

      console.log("Success:", response);

      alert("User registered successfully");

      navigate("/");
   } catch(error) {
      console.log(error);
      alert("Registration Failed");
   }
};
    return (

        <div className="flex justify-center items-center h-screen">

            <div className="border p-5 rounded w-96">

                <h1 className="text-2xl mb-5">
                    Register
                </h1>

                <input
                    type="text"
                    placeholder="Name"
                    value={userData.name}
                    onChange={(e)=>
                        setUserData({
                            ...userData,
                            name:e.target.value
                        })
                    }
                    className="border p-2 w-full mb-4"
                />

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
                    onClick={handleRegister}
                    className="border px-4 py-2 rounded"
                >
                    Register
                </button>

                <p>
                Do you have an account?{" "}

               <Link
                  to="/"
                  className="text-blue-500"
               >
                  Login
               </Link>

            </p>

            </div>
                

        </div>

    );
}

export default Register;