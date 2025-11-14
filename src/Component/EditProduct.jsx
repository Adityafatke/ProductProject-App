import React, { useState } from "react";

const ProductPanel = () => {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", imageUrl: "https://picsum.photos/100", price: 50000 },
    { id: 2, name: "Headphones", imageUrl: "https://picsum.photos/101", price: 3000 },
    { id: 3, name: "Keyboard", imageUrl: "https://picsum.photos/102", price: 1500 },
  ]);

  const handleDelete = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
  };

  const handleEdit = (id, field, value) => {
    const updated = products.map((p) =>
      p.id === id ? { ...p, [field]: value } : p
    );
    setProducts(updated);
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-blue-50 via-white to-sky-100 flex flex-col items-center justify-start p-8">
      <h1 className="text-3xl font-bold text-sky-700 mb-6">Edit Product Panel</h1>

      <div className="w-full max-w-6xl overflow-x-auto shadow-lg rounded-2xl bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-sky-100 text-sky-800 text-lg">
              <th className="p-4">Product ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Image URL</th>
              <th className="p-4">Price (₹)</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="border-b hover:bg-blue-50 transition-all duration-200"
              >
                <td className="p-4">
                  <input
                    type="number"
                    value={p.id}
                    onChange={(e) => handleEdit(p.id, "id", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                </td>
                <td className="p-4">
                  <input
                    type="text"
                    value={p.name}
                    onChange={(e) => handleEdit(p.id, "name", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                </td>
                <td className="p-4">
                  <input
                    type="text"
                    value={p.imageUrl}
                    onChange={(e) => handleEdit(p.id, "imageUrl", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                </td>
                <td className="p-4">
                  <input
                    type="number"
                    value={p.price}
                    onChange={(e) => handleEdit(p.id, "price", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                </td>
                <td className="p-4 text-center flex justify-center space-x-3">
                  <button
                    onClick={() => alert("✅ Edited product: " + p.name)}
                    className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-all duration-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-all duration-300"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductPanel;
