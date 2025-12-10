import React, { useEffect, useState } from "react";
import axios from "axios";
import StatCard from "./StatCard";
import CategoryCard from "./CategoryCard";
import ProductCard from "./ProductCard";
import OrderRow from "./OrderRow";
import fastfood from "../../assets/images/fastfood.jpeg";
import desifood from "../../assets/images/desifood.jpeg";
import snacks from "../../assets/images/snacks.jpeg";
import drinks from "../../assets/images/drinks.jpeg";
import shakes from "../../assets/images/shakes.jpeg";
import desserts from "../../assets/images/desserts.jpeg";
import bbq from "../../assets/images/bbq.jpeg"

const Dashboard = () => {
  const [loading, setLoading] = useState(true);

  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [categories, setCategories] = useState([]);

  const fetchSafe = async (url, setter) => {
    try {
      const res = await axios.get(url);
      setter(res.data || []);
    } catch (error) {
      console.warn("API failed →", url);
      setter([]);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([
        fetchSafe("http://localhost:3000/api/orders", setOrders),
        fetchSafe("http://localhost:3000/api/menu-items", setMenuItems),
        fetchSafe("http://localhost:3000/api/customers", setCustomers),
        fetchSafe("http://localhost:3000/api/dishes", setDishes),
        fetchSafe("http://localhost:3000/api/sellers", setSellers),
        fetchSafe("http://localhost:3000/api/subscribe", setSubscribers),
        fetchSafe("http://localhost:3000/api/contact", setContacts),
        fetchSafe("http://localhost:3000/api/categories", setCategories),
      ]);
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-20 text-gray-500 text-lg">
        Loading dashboard...
      </p>
    );

  const displayedCategories = categories.length
    ? categories
    : [
        { _id: "1", name: "Fast Food", img: fastfood },
        { _id: "2", name: "Desi Food", img: desifood },
        { _id: "3", name: "Snacks", img: snacks },
        { _id: "4", name: "Drinks", img: drinks },
        { _id: "5", name: "Shakes", img: shakes},
        { _id: "6", name: "Desserts", img: desserts },
        { _id: "7", name: "BBQ", img: bbq },
      ];

  return (
    <div className="space-y-10 p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard value={orders.length} title="Total Orders" />
        <StatCard value={customers.length} title="Customers" />
        <StatCard value={menuItems.length} title="Menu Items" />
        <StatCard value={subscribers.length} title="Subscribers" />
      </div>

      <h2 className="text-2xl font-semibold text-gray-800">Categories</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {displayedCategories.map((cat) => (
          <CategoryCard
            key={cat._id}
            img={cat.img}
            name={cat.name}
          />
        ))}
      </div>

      <h2 className="text-2xl font-semibold text-gray-800 mt-6">
        Best Selling Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.slice(0, 3).map((item) => (
          <ProductCard
            key={item._id}
            img={item.img || "https://via.placeholder.com/150"}
            name={item.name}
            price={`${item.price}`}
          />
        ))}
      </div>

      <h2 className="text-2xl font-semibold text-gray-800 mt-6">Recent Orders</h2>
      <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">
        <table className="w-full text-left min-w-[600px]">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 text-gray-600 font-medium">Order ID</th>
              <th className="p-4 text-gray-600 font-medium">Dish</th>
              <th className="p-4 text-gray-600 font-medium">Total</th>
              <th className="p-4 text-gray-600 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {orders.slice(0, 5).map((order) => (
              <OrderRow
                key={order._id}
                id={`#${order._id.slice(0, 6).toUpperCase()}`}
                name={order.item}
                price={`${order.price}`}
                status={order.status}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        <StatCard value={dishes.length} title="Dishes" />
        <StatCard value={sellers.length} title="Sellers" />
        <StatCard value={contacts.length} title="Contacts" />
      </div>
    </div>
  );
};

export default Dashboard;
