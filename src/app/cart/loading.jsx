export default function Loading() {
  return (
    <div style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div style={{ background: "#eefff7", padding: "24px 0" }}>
        <div className="container container-lg">
          <div className="skeleton-text" style={{ width: "160px" }} />
        </div>
      </div>

      <div className="container container-lg py-40">
        <div className="row g-4">
          {/* Cart Items */}
          <div className="col-lg-8">
            <div className="skeleton-card" style={{ padding: "24px" }}>
              {[...Array(3)].map((_, i) => (
                <div key={i} className="d-flex gap-16 align-items-center mb-20" style={{ paddingBottom: i < 2 ? "20px" : 0, borderBottom: i < 2 ? "1px solid #f0f0f0" : "none" }}>
                  <div className="skeleton" style={{ width: "90px", height: "90px", borderRadius: "12px", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div className="skeleton-text" style={{ width: "70%" }} />
                    <div className="skeleton-text" style={{ width: "30%", height: "12px" }} />
                    <div className="skeleton-text" style={{ width: "20%", marginBottom: 0 }} />
                  </div>
                  <div className="skeleton" style={{ width: "100px", height: "36px", borderRadius: "8px", flexShrink: 0 }} />
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="skeleton-card" style={{ padding: "24px" }}>
              <div className="skeleton-title" style={{ width: "60%" }} />
              <div className="d-flex justify-content-between mb-12">
                <div className="skeleton-text" style={{ width: "30%", marginBottom: 0 }} />
                <div className="skeleton-text" style={{ width: "20%", marginBottom: 0 }} />
              </div>
              <div className="d-flex justify-content-between mb-12">
                <div className="skeleton-text" style={{ width: "25%", marginBottom: 0 }} />
                <div className="skeleton-text" style={{ width: "15%", marginBottom: 0 }} />
              </div>
              <div style={{ height: "1px", background: "#f0f0f0", margin: "16px 0" }} />
              <div className="d-flex justify-content-between mb-20">
                <div className="skeleton-text" style={{ width: "20%", height: "18px", marginBottom: 0 }} />
                <div className="skeleton-text" style={{ width: "25%", height: "18px", marginBottom: 0 }} />
              </div>
              <div className="skeleton-btn" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
