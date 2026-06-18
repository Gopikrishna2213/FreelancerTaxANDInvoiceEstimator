import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";
import { getIncome } from "../services/incomeService";

function Tax() {

    const [totalIncome, setTotalIncome] = useState(0);
    const [tax, setTax] = useState(0);

    useEffect(() => {

        fetchIncome();

    }, []);

    const fetchIncome = async () => {

        try {

            const data = await getIncome();

            const total = data.reduce(
                (sum, item) => sum + Number(item.amount),
                0
            );

            setTotalIncome(total);

            calculateTax(total);

        }

        catch (error) {

            console.log(error);

        }

    };

    const calculateTax = (yearlyIncome) => {

        let taxAmount = 0;

        if (yearlyIncome <= 300000) {

            taxAmount = 0;

        }

        else if (yearlyIncome <= 700000) {

            taxAmount = yearlyIncome * 0.05;

        }

        else {

            taxAmount = yearlyIncome * 0.10;

        }

        setTax(taxAmount);

    };

    return (

        <div className="flex">

            <Sidebar />

            <div className="flex-1">

                <Navbar />

                <div className="p-5">

                    <h1 className="text-2xl mb-5">
                        Tax Estimator
                    </h1>

                    <div className="grid grid-cols-3 gap-5">

                        <div className="border p-5 rounded shadow">

                            <h3>Total Income</h3>

                            <p className="text-2xl mt-2">
                                INR {totalIncome}
                            </p>

                        </div>

                        <div className="border p-5 rounded shadow">

                            <h3>Estimated Tax</h3>

                            <p className="text-2xl mt-2">
                                INR {tax}
                            </p>

                        </div>

                        <div className="border p-5 rounded shadow">

                            <h3>Remaining Income</h3>

                            <p className="text-2xl mt-2">
                                INR {totalIncome - tax}
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Tax;