import React, { useState, useEffect } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import axios from "axios";
import fastfood from "../../assets/images/fastfood.jpeg";
import desifood from "../../assets/images/desifood.jpeg";
import snacks from "../../assets/images/snacks.jpeg";
import shakes from "../../assets/images/shakes.jpeg";
import drinks from "../../assets/images/drinks.jpeg";
import desserts from "../../assets/images/desserts.jpeg";
import bbq from "../../assets/images/bbq.jpeg";

const DishesPage = () => {

  const [dishes, setDishes] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [selectedDish, setSelectedDish] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    status: "Published",
    img: "",
    createdBy: "Admin",
  });

  const foodMenuCategories = [
    { name: "Fast Food", category: "Fast Food", img: fastfood, quantity: 100, createdBy: "Admin", status: "Published" },
    { name: "Desi Food", category: "Desi Food", img: desifood, quantity: 50, createdBy: "Admin", status: "Published" },
    { name: "Snacks", category: "Snacks", img: snacks, quantity: 200, createdBy: "Admin", status: "Published" },
    { name: "Drinks", category: "Drinks", img: drinks, quantity: 300, createdBy: "Admin", status: "Published" },
    { name: "Shakes", category: "Shakes", img: shakes, quantity: 150, createdBy: "Admin", status: "Published" },
    { name: "Desserts", category: "Desserts", img: desserts, quantity: 120, createdBy: "Admin", status: "Published" },
    { name: "BBQ", category: "BBQ", img: bbq, quantity: 80, createdBy: "Admin", status: "Published" },
  ];

  useEffect(() => {
    fetchDishes();
  }, []);

  const fetchDishes = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/dishes");
      setDishes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const mergedDishes = [...foodMenuCategories, ...dishes];

  const openAddModal = () => {
    setFormData({
      name: "",
      category: "",
      quantity: "",
      status: "Published",
      img: "",
      createdBy: "Admin",
    });
    setModalType("add");
    setModalOpen(true);
  };

  const openEditModal = (dish) => {
    setSelectedDish(dish);
    setFormData({ ...dish });
    setModalType("edit");
    setModalOpen(true);
  };

  const openDeleteModal = (dish) => {
    setSelectedDish(dish);
    setModalType("delete");
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      if (modalType === "add") {
        const res = await axios.post("http://localhost:3000/api/dishes", formData);
        setDishes([...dishes, res.data]);
      } else if (modalType === "edit") {
        const res = await axios.put(`http://localhost:3000/api/dishes/${selectedDish._id}`, formData);
        setDishes(dishes.map(d => (d._id === selectedDish._id ? res.data : d)));
      }
      setModalOpen(false);
      setSelectedDish(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      if (selectedDish._id) {
        await axios.delete(`http://localhost:3000/api/dishes/${selectedDish._id}`);
        setDishes(dishes.filter(d => d._id !== selectedDish._id));
      }
      setModalOpen(false);
      setSelectedDish(null);
    } catch (err) {
      console.error(err);
    }
  };

  const statusColors = {
    Published: "bg-green-100 text-green-700",
    Draft: "bg-red-100 text-red-700",
    Reviewing: "bg-yellow-100 text-yellow-700",
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Dishes</h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition cursor-pointer"
        >
          Add Dish
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 border-b">
            <tr className="h-12 text-gray-600">
              <th className="px-4">Image</th>
              <th className="px-4">Dish Name</th>
              <th className="px-4">Category</th>
              <th className="px-4">Quantity</th>
              <th className="px-4">Created By</th>
              <th className="px-4">Status</th>
              <th className="px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mergedDishes.map((dish, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 transition">
                <td className="px-4 py-2">
                  {dish.img ? (
                    <img src={dish.img} alt={dish.name} className="w-16 h-16 object-cover rounded-lg" />
                  ) : (
                    "-"
                  )}
                </td>
                <td className="px-4 py-2">{dish.name || "—"}</td>
                <td className="px-4 py-2">{dish.category || "—"}</td>
                <td className="px-4 py-2">{dish.quantity > 0 ? dish.quantity : "—"}</td>
                <td className="px-4 py-2">{dish.createdBy || "—"}</td>
                <td className="px-4 py-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[dish.status] || "bg-gray-100 text-gray-700"}`}>
                    {dish.status || "Draft"}
                  </span>
                </td>
                <td className="px-4 py-2 flex gap-2 mt-4">
                  <button
                    onClick={() => openEditModal(dish)}
                    className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 cursor-pointer"
                  >
                    <FiEdit />
                  </button>
                  <button
                    onClick={() => openDeleteModal(dish)}
                    className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 cursor-pointer"
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
            {(modalType === "add" || modalType === "edit") && (
              <>
                <h2 className="text-2xl font-bold mb-4">{modalType === "add" ? "Add Dish" : "Edit Dish"}</h2>
                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    placeholder="Dish Name"
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Category"
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                  />
                  <input
                    type="number"
                    placeholder="Quantity"
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                    value={formData.quantity}
                    onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                  />
                  <input
                    type="file"
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                    accept="image/*"
                    onChange={e => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => setFormData({ ...formData, img: reader.result });
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                  {formData.img && (
                    <img
                      src={formData.img}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded mt-2"
                    />
                  )}
                  <select
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                    value={formData.status}
                    onChange={e => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                    <option value="Reviewing">Reviewing</option>
                  </select>
                </div>
                <div className="flex justify-end gap-3 mt-5">
                  <button
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 cursor-pointer"
                  >
                    {modalType === "add" ? "Add" : "Save"}
                  </button>
                </div>
              </>
            )}

            {modalType === "delete" && (
              <>
                <h2 className="text-2xl font-bold mb-4">Confirm Delete</h2>
                <p>
                  Are you sure you want to delete <span className="font-semibold">{selectedDish?.name}</span>?
                </p>
                <div className="flex justify-end gap-3 mt-5">
                  <button
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDelete}
                    className="px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default DishesPage