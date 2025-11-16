// app/en/store/page.js
import { products } from "../../../data-products";

export default function StoreEn() {
  return (
    <section>
      <h1 style={{ fontSize: "28px", marginBottom: "16px" }}>Store (English)</h1>
      <p style={{ marginBottom: "20px" }}>
        Below is a sample product list for Hoomix Trading Inc. Later we will connect this
        to a real database and user-based pricing.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
        }}
      >
        {products.map((p) => (
          <article
            key={p.id}
            style={{
              backgroundColor: "#ffffff",
              padding: "16px",
              borderRadius: "8px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
          >
            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>{p.name_en}</h2>
            <p style={{ fontSize: "14px", marginBottom: "8px" }}>{p.description_en}</p>

            <div style={{ fontSize: "14px" }}>
              <div>Consumer price: <strong>${p.consumerPrice.toFixed(2)}</strong></div>
              <div>Business / wholesale: <strong>${p.wholesalePrice.toFixed(2)}</strong></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
