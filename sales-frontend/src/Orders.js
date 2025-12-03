import React, { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error("Error fetching orders:", err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📦 قائمة الطلبات</h1>
      {orders.length === 0 ? (
        <p className="text-gray-500">لا توجد طلبات حالياً.</p>
      ) : (
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2">رقم الطلب</th>
              <th className="p-2">العميل</th>
              <th className="p-2">المجموع</th>
              <th className="p-2">التاريخ</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t hover:bg-gray-50">
                <td className="p-2">{o.id}</td>
                <td className="p-2">{o.customer_name || "غير معروف"}</td>
                <td className="p-2">{o.total} د.ل</td>
                <td className="p-2">
                  {new Date(o.created_at).toLocaleString("ar-LY")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Orders;
