import { useState, useEffect } from "react";
import { addIncome, getIncome } from "../services/incomeService";
import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";

function Income() {

  useEffect(()=>{

   fetchIncome();

},[]);

const fetchIncome = async()=>{

   try{

      const data = await getIncome();

      setIncomeList(data);

   }

   catch(error){

      console.log(error);

   }

};

  const [editIndex, setEditIndex] = useState(null);

  const editIncome = (index) => {

    setIncomeData(incomeList[index]);

    setEditIndex(index);

  };

  const deleteIncome = (indexToDelete) => {

  const updatedList = incomeList.filter(
        (_,index)=> index !== indexToDelete
    );

    setIncomeList(updatedList);

  };

  const [incomeData, setIncomeData] = useState({
   amount:"",
   client:"",
   category:"",
   date:""
 });
  const [incomeList, setIncomeList] = useState([]);

  const handleSubmit = async () => {

   try{

      const savedIncome =
      await addIncome(incomeData);

      setIncomeList([
         ...incomeList,
         savedIncome
      ]);

      setIncomeData({
         amount:"",
         client:"",
         category:"",
         date:""
      });

   }

   catch(error){

      console.log(error);

   }

};

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-5">

          <h1 className="text-2xl mb-5">
            Add Income
          </h1>

          <div className="border p-5 rounded-lg shadow">

            <input
              type="number"
              placeholder="Amount"
              value={incomeData.amount}
              onChange={(e)=>
                setIncomeData({
                  ...incomeData,
                  amount:e.target.value
                })
              }
              className="border p-2 w-full mb-4 rounded"
            />

            <input
              type="text"
              placeholder="Client Name"
              value={incomeData.client}
              onChange={(e)=>
                setIncomeData({
                  ...incomeData,
                  client:e.target.value
                })
              }
              className="border p-2 w-full mb-4 rounded"
            />

            <input
              type="text"
              placeholder="Category"
              value={incomeData.category}
              onChange={(e)=>
                setIncomeData({
                  ...incomeData,
                  category:e.target.value
                })
              }
              className="border p-2 w-full mb-4 rounded"
            />

            <input
              type="date"
              value={incomeData.date}
              onChange={(e)=>
                setIncomeData({
                  ...incomeData,
                  date:e.target.value
                })
              }
              className="border p-2 w-full mb-4 rounded"
            />

            <button
              onClick={handleSubmit}
              className="border px-4 py-2 rounded"
            >
              Add Income
            </button>

          </div>

          <div className="mt-6">

            <h2 className="text-xl mb-3">
              Income Records
            </h2>

            {incomeList.map((item,index)=>(

              <div
                key={index}
                className="border p-4 rounded mb-3"
              >
                <p>Amount: ₹{item.amount}</p>
                <p>Client: {item.client}</p>
                <p>Category: {item.category}</p>
                <p>Date: {item.date}</p>
                <button
                    onClick={() => editIncome(index)}
                    className="border px-3 py-1 mt-3 mr-3 rounded"
                  >
                    Edit
                </button>
                <button
                    onClick={()=>deleteIncome(index)}
                    className="border px-3 py-1 mt-3 rounded"
                  >
                    Delete
                </button>
              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Income;