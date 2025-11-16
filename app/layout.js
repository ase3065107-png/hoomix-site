export const metadata = {
  title: "Hoomix Trading Inc",
  description: "Bilingual EN/FR website for Hoomix Trading Inc.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "sans-serif", backgroundColor: "#f7f7f7" }}>
        <header
          style={{
            backgroundColor: "#111827",
            color: "#fff",
            padding: "12px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontWeight: "bold", fontSize: "18px" }}>Hoomix Trading Inc</div>
          <nav style={{ display: "flex", gap: "12px", fontSize: "14px" }}>
            <a href="/en" style={{ color: "#9CA3AF", textDecoration: "none" }}>EN</a>
            <a href="/fr" style={{ color: "#9CA3AF", textDecoration: "none" }}>FR</a>
          </nav>
        </header>
        <main style={{ padding: "32px" }}>{children}</main>
      </body>
    </html>
  );
}

