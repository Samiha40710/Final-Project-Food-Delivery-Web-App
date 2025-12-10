import React from "react";

const OrderRow = ({ id, name, price, status }) => {
  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="p-4 font-medium">{id}</td>
      <td className="p-4">{name}</td>
      <td className="p-4 font-semibold">Rs {price}</td>
      <td className="p-4">
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            status === "Delivered"
              ? "bg-green-100 text-green-800"
              : status === "Cancelled"
              ? "bg-red-100 text-red-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {status}
        </span>
      </td>
    </tr>
  );
};

export default OrderRow;
