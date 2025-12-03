import React, { useEffect, useState } from "react";
import axios from "axios";

function NewOrderPage() {
  const [products, setProducts] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");

  // جلب قائمة المنتجات من السيرفر
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("خطأ في جلب المنتجات:", err));
  }, []);

  // إضافة منتج إلى الطلب
  const addItem = (product) => {
    const existing = items.find((i) => i.product_id === product.id);
    if (existing) {
      setItems(
        items.map((i) =>
          i.product_id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      );
    } else {
      setItems([...items, { product_id: product.id, quantity: 1 }]);
    }
  };

  // إرسال الطلب إلى السيرفر
  const submitOrder = async () => {
    if (!customerId || items.length === 0) {
      setMessage("⚠️ الرجاء إدخال رقم الزبون واختيار منتجات.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/api/orders", {
        customer_id: customerId,
        items,
      });
      setMessage("✅ تم إنشاء الطلب بنجاح! رقم الطلب: " + res.data.order.id);
      setItems([]);
      setCustomerId("");
    } catch (err) {
      console.error(err);
      setMessage("❌ حدث خطأ أثناء إنشاء الطلب.");
    }
  };

  return (
    <div style={{ padding: "30px", direction: "rtl", fontFamily: "Tajawal" }}>
      <h1>🛍️ إنشاء طلب جديد</h1>

      <div style={{ marginBottom: "20px" }}>
        <label>رقم الزبون:</label>
        <input
          type="number"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          style={{
            marginLeft: "10px",
            padding: "5px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      <h2>المنتجات المتاحة:</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "10px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              background: "#f9f9f9",
            }}
          >
            <h3>{p.name}</h3>
            <p>السعر: {p.price} د.ل</p>
            <p>المخزون: {p.stock}</p>
            <button
              onClick={() => addItem(p)}
              style={{
                background: "#007bff",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              إضافة
            </button>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: "30px" }}>🧾 الطلب الحالي:</h2>
      {items.length === 0 ? (
        <p>لم يتم اختيار أي منتج بعد.</p>
      ) : (
        <ul>
          {items.map((i) => {
            const product = products.find((p) => p.id === i.product_id);
            return (
              <li key={i.product_id}>
                {product ? product.name : "منتج غير معروف"} - الكمية:{" "}
                {i.quantity}
              </li>
            );
          })}
        </ul>
      )}

      <button
        onClick={submitOrder}
        style={{
          background: "green",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          marginTop: "20px",
          cursor: "pointer",
        }}
      >
        حفظ الطلب
      </button>

      {message && (
        <p style={{ marginTop: "20px", fontWeight: "bold", color: "blue" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default NewOrderPage;
