import { useState } from "react";
import jsPDF from "jspdf";
import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";

function Invoice() {

   const generatePDF = () => {

   const doc = new jsPDF();

   doc.setFontSize(20);

   doc.text(
      "Freelancer Invoice",
      20,
      20
   );

   doc.setFontSize(12);

   doc.text(
      `Client: ${invoiceData.client}`,
      20,
      50
   );

   doc.text(
      `Project: ${invoiceData.project}`,
      20,
      70
   );

   doc.text(
   `Amount: INR ${invoiceData.amount}`,
   20,
   90
);

   doc.save("invoice.pdf");

};

   const [invoiceData,setInvoiceData] = useState({

      client:"",
      project:"",
      amount:""

   });

   return (

      <div className="flex">

         <Sidebar/>

         <div className="flex-1">

            <Navbar/>

            <div className="p-5">

               <h1 className="text-2xl mb-5">
                  Invoice Generator
               </h1>

               <div className="border p-5 rounded-lg shadow">

                  <input
                     type="text"
                     placeholder="Client Name"
                     value={invoiceData.client}
                     onChange={(e)=>
                        setInvoiceData({
                           ...invoiceData,
                           client:e.target.value
                        })
                     }
                     className="border p-2 w-full mb-4 rounded"
                  />

                  <input
                     type="text"
                     placeholder="Project Name"
                     value={invoiceData.project}
                     onChange={(e)=>
                        setInvoiceData({
                           ...invoiceData,
                           project:e.target.value
                        })
                     }
                     className="border p-2 w-full mb-4 rounded"
                  />

                  <input
                     type="number"
                     placeholder="Amount"
                     value={invoiceData.amount}
                     onChange={(e)=>
                        setInvoiceData({
                           ...invoiceData,
                           amount:e.target.value
                        })
                     }
                     className="border p-2 w-full mb-4 rounded"
                  />

                  <button
   onClick={generatePDF}
   className="border px-4 py-2 rounded"
>
   Generate Invoice
</button>

               </div>

            </div>

         </div>

      </div>

   );
}

export default Invoice;