import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";
import { getIncome } from "../services/incomeService";

function Dashboard(){

    const [totalIncome,setTotalIncome] = useState(0);
    const [tax,setTax] = useState(0);
    const [records,setRecords] = useState(0);

    useEffect(()=>{

        fetchData();

    },[]);

    const fetchData = async()=>{

        try{

            const data = await getIncome();

            setRecords(data.length);

            const total = data.reduce(
                (sum,item)=>
                sum + Number(item.amount),
                0
            );

            setTotalIncome(total);

            calculateTax(total);

        }

        catch(error){

            console.log(error);

        }

    };

    const calculateTax=(income)=>{

        let taxAmount=0;

        if(income<=300000){

            taxAmount=0;

        }
        else if(income<=700000){

            taxAmount=income*0.05;

        }
        else{

            taxAmount=income*0.10;

        }

        setTax(taxAmount);

    };

    return(

        <div className="flex">

            <Sidebar/>

            <div className="flex-1">

                <Navbar/>

                <div className="p-5">

                    <h1 className="text-2xl mb-5">
                        Dashboard
                    </h1>

                    <div className="grid grid-cols-4 gap-5">

                        <div className="border p-5 rounded">
                            <h3>Total Income</h3>
                            <p>INR {totalIncome}</p>
                        </div>

                        <div className="border p-5 rounded">
                            <h3>Estimated Tax</h3>
                            <p>INR {tax}</p>
                        </div>

                        <div className="border p-5 rounded">
                            <h3>Net Income</h3>
                            <p>INR {totalIncome-tax}</p>
                        </div>

                        <div className="border p-5 rounded">
                            <h3>Total Records</h3>
                            <p>{records}</p>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Dashboard;