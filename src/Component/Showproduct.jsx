import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const ShowAllProduct = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const GetData = async () => {
    try {
      const Products = await axios.get("http://localhost:7298/api/Product/GetAllProducts");
      console.log("Fetched Products:", Products.data);
      setData(Products.data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetData();
  }, []);

  if (loading) return <h2 className="text-center mt-10">Loading...</h2>;
  if (error) return <h2 className="text-center mt-10 text-red-600">Error fetching products</h2>;

  return (
    <div className="h-auto w-full bg-gradient-to-br from-sky-50 via-white to-blue-100 py-16 px-6">
      <h1 className="text-4xl font-extrabold text-center text-sky-700 mb-12 tracking-wide">
        Our Products
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {data.map((p, index) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6, ease: "easeOut" }}
            whileHover={{
              scale: 1.05,
              boxShadow:
                "0px 10px 25px rgba(0, 150, 255, 0.3), 0px 0px 20px rgba(0, 200, 255, 0.4)",
            }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
          >
            <div className="overflow-hidden">
              <motion.img
                src={p.imageUrl}
                alt={p.name}
                className="w-full h-56 object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold text-gray-800">{p.name}</h2>
              <p className="text-sky-600 font-bold text-lg mt-2">
                ₹{p.price?.toLocaleString()}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ShowAllProduct;
