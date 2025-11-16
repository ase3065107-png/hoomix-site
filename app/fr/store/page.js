// app/fr/store/page.js
import { products } from "../../../data-products";

export default function StoreFr() {
  return (
    <section>
      <h1 style={{ fontSize: "28px", marginBottom: "16px" }}>Magasin (FR)</h1>
      <p style={{ marginBottom: "20px" }}>
        Voici une liste d&apos;exemples de produits pour Hoomix Trading Inc. Plus tard,
        nous connecterons cette page à une base de données réelle et à une tarification
        basée sur le type de client.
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
            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>{p.name_fr}</h2>
            <p style={{ fontSize: "14px", marginBottom: "8px" }}>{p.description_fr}</p>

            <div style={{ fontSize: "14px" }}>
              <div>Prix consommateur : <strong>${p.consumerPrice.toFixed(2)}</strong></div>
              <div>Prix entreprise / gros : <strong>${p.wholesalePrice.toFixed(2)}</strong></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
