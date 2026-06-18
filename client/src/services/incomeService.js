import axios from "axios";

const API_URL = "http://localhost:5000/income";

export const addIncome = async (incomeData) => {

   const response = await axios.post(
      API_URL,
      incomeData
   );

   return response.data;
};

export const getIncome = async () => {

   const response = await axios.get(
      API_URL
   );

   return response.data;
};