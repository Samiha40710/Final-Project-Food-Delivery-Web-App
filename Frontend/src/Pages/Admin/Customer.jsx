import React, { useEffect, useState } from "react";
import axios from "axios";

const Customer = () => {

  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [customersRes, ordersRes] = await Promise.all([
        axios.get("http://localhost:3000/api/customers"),
        axios.get("http://localhost:3000/api/orders")
      ]);

      let existingCustomers = customersRes.data;
      const allOrders = ordersRes.data;

      for (let order of allOrders) {
        if (order.billing && order.billing.email) {
          const exists = existingCustomers.find(c => c.email === order.billing.email);
          if (!exists) {
            const newCustomer = {
              name: `${order.billing.firstName} ${order.billing.lastName}`,
              email: order.billing.email,
              phone: order.billing.phone,
              status: "Active",
              since: new Date()
            };
            await axios.post("http://localhost:3000/api/customers", newCustomer);
            existingCustomers.push(newCustomer);
          }
        }
      }

      for (let customer of existingCustomers) {
        const customerOrders = allOrders.filter(o => o.billing?.email === customer.email);
        if (customerOrders.length === 0) {
          try {
            await axios.delete(`http://localhost:3000/api/customers/${customer._id}`);
          } catch (err) {
            console.error("Failed to delete customer:", customer.email, err);
          }
        }
      }

      existingCustomers = existingCustomers.filter(c =>
        allOrders.some(o => o.billing?.email === c.email)
      );

      setCustomers(existingCustomers);
      setOrders(allOrders);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Customers</h1>

      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 border-b">
            <tr className="h-12 text-gray-600">
              <th className="px-4">Name</th>
              <th className="px-4">Email</th>
              <th className="px-4">Phone</th>
              <th className="px-4">Orders</th>
              <th className="px-4">Since</th>
              <th className="px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => {
              const customerOrders = orders.filter(o => o.billing?.email === c.email);
              return (
                <tr key={c.email} className="border-b hover:bg-gray-50 transition">
                  <td className="px-4 py-2">{c.name}</td>
                  <td className="px-4 py-2">{c.email}</td>
                  <td className="px-4 py-2">{c.phone}</td>
                  <td className="px-4 py-2">{customerOrders.length}</td>
                  <td className="px-4 py-2">{new Date(c.since).toLocaleDateString()}</td>
                  <td className="px-4 py-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${c.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {c.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Customer