import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddProduct = () => {

  const [data , setData] = useState([])

  const [product, setProduct] = useState({
    id: "",
    Name: "",
    Url: "",
    Price: ""
  });

  const handleData =(e)=>
    {
      const name = e.target.name;
      const value = e.target.value;
      setProduct({...product,[name]: value})
    }
  
    const handleSubmit = (e) =>
      {
        e.preventDefault()
        setData([...data,product])

      }

  return (
    <div className="h-122 w-screen bg-gradient-to-br from-sky-100 via-white to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md transition-transform transform hover:scale-[1.02]">
        <h1 className="text-3xl font-bold text-center mb-6 text-sky-700">
          Add Product
        </h1>

        <form className="flex flex-col space-y-5" onSubmit={handleSubmit} >
          <input
            name="Category"
            type="dropdown"
            onChange={handleData}
            placeholder="Enter Product Category"
            className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
          />

          <input
            name="Name"
            type="text"
            onChange={handleData}
            placeholder="Enter Product Name"
            className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
          />

          <input
            name="Url"
            type="text"
            onChange={handleData}
                        placeholder="Enter Product Image URL"
            className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
          />

          <input
            name="Price"
            type="number"
            onChange={handleData}
            placeholder="Enter Price"
            className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
          />

          <button
            type="submit" 
            className="bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-xl hover:from-sky-600 hover:to-blue-700 transition-all duration-300">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
