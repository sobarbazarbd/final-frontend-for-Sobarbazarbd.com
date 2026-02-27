export default function Loading() {
  return (
    <div style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div style={{ background: "#eefff7", padding: "24px 0" }}>
        <div className="container container-lg">
          <div className="skeleton-text" style={{ width: "100px" }} />
        </div>
      </div>
      <div className="container container-lg py-40">
        <div className="skeleton-title" style={{ width: "120px", marginBottom: "32px" }} />
        <div className="row g-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="col-lg-4 col-sm-6">
              <div className="skeleton-card">
                <div className="skeleton" style={{ width: "100%", height: "200px", borderRadius: "12px", marginBottom: "16px" }} />
                <div className="skeleton-text" style={{ width: "40%", height: "10px" }} />
                <div className="skeleton-title" style={{ width: "85%" }} />
                <div className="skeleton-text" style={{ width: "95%" }} />
                <div className="skeleton-text" style={{ width: "60%" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
