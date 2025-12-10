import React, { useState, useEffect } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import axios from "axios";
import { menuList as MenuData } from "../../Data/MenuData";

const MenuItems = () => {

  const [itemsList, setItemsList] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    mainCategory: "",
    category: "",
    price: "",
    status: "Available",
    img: "",
  });

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/menu-items");
        const backend = res.data || [];

        const merged = [
          ...MenuData.map((item) => ({
            ...item,
            isStatic: true,
            uniqueKey: "s-" + item.id,
          })),
          ...backend.map((item) => ({
            ...item,
            isStatic: false,
            uniqueKey: "b-" + item._id,
          })),
        ];

        setItemsList(merged);
      } catch (err) {
        console.log("Error fetching menu items:", err);
      }
    };

    fetchMenuItems();
  }, []);

  const ITEMS_PER_PAGE = 8;
  const [currentPage, setCurrentPage] = useState(1);
  const paginatedItems = itemsList.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const openAddModal = () => {
    setFormData({
      name: "",
      mainCategory: "",
      category: "",
      price: "",
      status: "Available",
      img: "",
    });
    setModalType("add");
    setSelectedItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    if (item.isStatic) {
      setSelectedItem(item);
      setModalType("static-edit");
      setModalOpen(true);
      return;
    }

    setSelectedItem(item);
    setFormData({ ...item });
    setModalType("edit");
    setModalOpen(true);
  };

  const openDeleteModal = (item) => {
    if (item.isStatic) {
      setSelectedItem(item);
      setModalType("static-delete");
      setModalOpen(true);
      return;
    }

    setSelectedItem(item);
    setModalType("delete");
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!formData.name || !formData.mainCategory || !formData.category || !formData.price) {
      alert("All fields required!");
      return;
    }

    try {
      if (modalType === "add") {
        const res = await axios.post("http://localhost:3000/api/menu-items", formData);
        const newItem = {
          ...res.data,
          isStatic: false,
          uniqueKey: "b-" + res.data._id,
        };
        setItemsList((prev) => [...prev, newItem]);
      }

      if (modalType === "edit" && selectedItem) {
        const res = await axios.put(
          `http://localhost:3000/api/menu-items/${selectedItem._id}`,
          formData
        );
        const updatedItem = {
          ...res.data,
          isStatic: false,
          uniqueKey: "b-" + res.data._id,
        };
        setItemsList((prev) =>
          prev.map((item) => (item._id === selectedItem._id ? updatedItem : item))
        );
      }

      setModalOpen(false);
      setSelectedItem(null);
    } catch (err) {
      console.log("Save error:", err);
      alert("Saving failed!");
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:3000/api/menu-items/${selectedItem._id}`
      );

      setItemsList((prev) =>
        prev.filter((item) => item._id !== selectedItem._id)
      );

      setModalOpen(false);
      setSelectedItem(null);
    } catch (err) {
      console.log("Delete error:", err);
      alert("Delete failed!");
    }
  };

  const statusColors = {
    Available: "bg-green-100 text-green-700",
    Unavailable: "bg-red-100 text-red-700",
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Menu Items</h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition cursor-pointer"
        >
          Add Item
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md border">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3">Image</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Main Category</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedItems.map((item) => (
              <tr key={item.uniqueKey} className="border-b">
                <td className="px-4 py-3">
                  {item.img ? (
                    <img src={item.img} className="w-16 h-16 rounded object-cover" />
                  ) : (
                    "-"
                  )}
                </td>

                <td className="px-4 py-3 font-medium">{item.name || "-"}</td>

                <td className="px-4 py-3">
                  {item.mainCategory === "Fast Food"
                    ? "Fast Food"
                    : item.mainCategory === "Desi Food"
                      ? "Desi Food"
                      : "-"}
                </td>

                <td className="px-4 py-3">{item.category || "-"}</td>

                <td className="px-4 py-3">Rs {item.price || "-"}</td>

                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 rounded-full ${statusColors[item.status] || ""
                      }`}
                  >
                    {item.status || "-"}
                  </span>
                </td>

                <td className="px-4 py-3 flex gap-3 mt-4">
                  <button
                    onClick={() => openEditModal(item)}
                    className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 cursor-pointer"
                  >
                    <FiEdit />
                  </button>

                  <button
                    onClick={() => openDeleteModal(item)}
                    className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 cursor-pointer"
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {paginatedItems.length === 0 && (
          <p className="text-center p-4 text-gray-500">No items found</p>
        )}
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button
          className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition disabled:bg-gray-300 cursor-pointer"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>

        <span>
          Page {currentPage} of {Math.ceil(itemsList.length / ITEMS_PER_PAGE)}
        </span>

        <button
          className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition disabled:bg-gray-300 cursor-pointer"
          disabled={currentPage === Math.ceil(itemsList.length / ITEMS_PER_PAGE)}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl w-[400px] shadow-lg">

            {modalType === "static-edit" && (
              <>
                <h2 className="text-xl font-bold mb-4 text-red-500">Edit Not Allowed</h2>
                <p>
                  <strong>{selectedItem?.name}</strong> is a static item and cannot be edited.
                </p>

                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 bg-gray-200 rounded cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </>
            )}

            {modalType === "static-delete" && (
              <>
                <h2 className="text-xl font-bold mb-4 text-red-600">Delete Not Allowed</h2>
                <p>
                  <strong>{selectedItem?.name}</strong> is a static item and cannot be deleted.
                </p>

                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 bg-gray-200 rounded cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </>
            )}

            {(modalType === "add" || modalType === "edit") && (
              <>
                <h2 className="text-xl font-bold mb-4">
                  {modalType === "add" ? "Add Item" : "Edit Item"}
                </h2>

                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    placeholder="Name"
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />

                  <select
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                    value={formData.mainCategory}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        mainCategory: e.target.value,
                        category: "",
                      })
                    }
                  >
                    <option value="">Select Main Category</option>
                    <option value="Fast Food">Fast Food</option>
                    <option value="Desi Food">Desi Food</option>
                  </select>

                  <select
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  >
                    <option value="">Select Category</option>

                    {formData.mainCategory === "Fast Food" && (
                      <>
                        <option value="Food Item">Food Item</option>
                        <option value="Snacks">Snacks</option>
                        <option value="Shakes">Shakes</option>
                        <option value="Drinks">Drinks</option>
                        <option value="Desserts">Desserts</option>
                      </>
                    )}

                    {formData.mainCategory === "Desi Food" && (
                      <>
                        <option value="BBQ">BBQ</option>
                        <option value="Snacks">Snacks</option>
                        <option value="Desserts">Desserts</option>
                      </>
                    )}
                  </select>

                  <input
                    type="number"
                    placeholder="Price"
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                  />

                  <input
                    type="file"
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () =>
                          setFormData({ ...formData, img: reader.result });
                        reader.readAsDataURL(file);
                      }
                    }}
                  />

                  {formData.img && (
                    <img
                      src={formData.img}
                      className="w-20 h-20 object-cover rounded"
                    />
                  )}
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </>
            )}

            {modalType === "delete" && (
              <>
                <h2 className="text-xl font-bold mb-4">Confirm Delete</h2>
                <p>
                  Are you sure you want to delete{" "}
                  <strong>{selectedItem?.name}</strong>?
                </p>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-200 rounded cursor-pointer"
                    onClick={() => setModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="px-4 py-2 bg-red-500 text-white rounded cursor-pointer"
                    onClick={handleDelete}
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

export default MenuItems