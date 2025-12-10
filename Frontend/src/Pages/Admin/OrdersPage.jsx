import React, { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import axios from "axios";

const OrdersPage = () => {

  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCompleteOrder = async (orderId) => {
    try {
      await axios.put(`http://localhost:3000/api/orders/${orderId}`, { status: "Completed" });
      setOrders((prev) =>
        prev.map((order) => (order._id === orderId ? { ...order, status: "Completed" } : order))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const openDeleteModal = (order) => {
    setSelectedOrder(order);
    setModalOpen(true);
  };

  const handleDelete = async () => {
    try {
      if (!selectedOrder) return;
      await axios.delete(`http://localhost:3000/api/orders/${selectedOrder._id}`);
      setOrders((prev) => prev.filter((o) => o._id !== selectedOrder._id));
      setModalOpen(false);
      setSelectedOrder(null);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredOrders = orders
    .filter((o) => o.item.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sortOrder === "latest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-6">
      <header className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-md border border-gray-200 space-y-4 md:space-y-0">
        <h1 className="text-3xl font-bold text-gray-800">Orders Dashboard</h1>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-72 px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-orange-400 rounded-xl outline-none transition"
          placeholder="Search orders..."
        />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-2xl shadow-md border border-gray-200 flex flex-col items-center">
          <p className="text-gray-500 text-lg">Total Orders</p>
          <h2 className="text-4xl font-bold mt-2">{orders.length}</h2>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-md border border-gray-200 flex flex-col items-center">
          <p className="text-gray-500 text-lg">Pending Orders</p>
          <h2 className="text-4xl font-bold mt-2">{orders.filter(o => o.status === "Pending").length}</h2>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-md border border-gray-200 flex flex-col items-center">
          <p className="text-gray-500 text-lg">Completed Orders</p>
          <h2 className="text-4xl font-bold mt-2">{orders.filter(o => o.status === "Completed" || o.status === "Paid").length}</h2>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
          <h2 className="text-2xl font-semibold text-gray-800">Order History</h2>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
          >
            <option value="latest">Sort: Latest</option>
            <option value="oldest">Sort: Oldest</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm h-12">
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Order ID</th>
                <th className="px-4 py-2">Dish</th>
                <th className="px-4 py-2">Total</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {filteredOrders.map((order) => (
                <React.Fragment key={order._id}>
                  <tr className="border-b hover:bg-gray-50 transition">
                    <td className="px-4 py-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 font-medium">{order._id.slice(0, 8).toUpperCase()}</td>
                    <td className="px-4 py-3">{order.item}</td>
                    <td className="px-4 py-3 font-semibold">Rs {order.price}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : order.status === "Paid" || order.status === "Completed"
                            ? "bg-green-100 text-green-600"
                            : "bg-pink-100 text-pink-600"
                          }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 flex flex-wrap gap-2">
                      <button
                        onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                        className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition cursor-pointer"
                      >
                        {expandedOrder === order._id ? "Hide Details" : "View Details"}
                      </button>

                      {order.status === "Pending" && (
                        <button
                          onClick={() => handleCompleteOrder(order._id)}
                          className="px-4 py-1 rounded-xl bg-green-500 text-white hover:bg-green-600 transition cursor-pointer"
                        >
                          Mark Completed
                        </button>
                      )}

                      <button
                        onClick={() => openDeleteModal(order)}
                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 cursor-pointer"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>

                  {expandedOrder === order._id && (
                    <tr className="bg-gray-50">
                      <td colSpan={7} className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h3 className="font-semibold text-gray-800 mb-2">Billing Info</h3>
                            <p>{order.billing.firstName} {order.billing.lastName}</p>
                            <p>{order.billing.address}</p>
                            <p>{order.billing.city}, {order.billing.state}, {order.billing.country}</p>
                            <p>ZIP: {order.billing.zip}</p>
                            <p>Email: {order.billing.email}</p>
                            <p>Phone: {order.billing.phone}</p>
                          </div>

                          {order.shipDifferent && (
                            <div>
                              <h3 className="font-semibold text-gray-800 mb-2">Shipping Info</h3>
                              <p>{order.shipAddress.firstName} {order.shipAddress.lastName}</p>
                              <p>{order.shipAddress.address}</p>
                              <p>{order.shipAddress.city}, {order.shipAddress.state}, {order.shipAddress.country}</p>
                              <p>ZIP: {order.shipAddress.zip}</p>
                            </div>
                          )}

                          <div>
                            <h3 className="font-semibold text-gray-800 mb-2">Payment Method</h3>
                            <p>{order.paymentMethod === "card" ? "Card" : order.paymentMethod}</p>
                            {order.paymentMethod === "card" && (
                              <div>
                                <p>Card Name: {order.cardDetails.cardName}</p>
                                <p>Card Number: **** **** **** {order.cardDetails.cardNumber.slice(-4)}</p>
                                <p>Expiry: {order.cardDetails.expiry}</p>
                              </div>
                            )}
                          </div>

                          {order.message && (
                            <div className="md:col-span-2">
                              <h3 className="font-semibold text-gray-800 mb-2">Notes</h3>
                              <p>{order.message}</p>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Confirm Delete</h2>
            <p>
              Are you sure you want to delete order <span className="font-semibold">{selectedOrder?._id.slice(0, 8).toUpperCase()}</span>?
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
          </div>
        </div>
      )}
    </div>
  )
}

export default OrdersPage