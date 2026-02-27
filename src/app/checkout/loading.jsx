export default function Loading() {
  return (
    <div style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div style={{ background: "#eefff7", padding: "24px 0" }}>
        <div className="container container-lg">
          <div className="skeleton-text" style={{ width: "140px" }} />
        </div>
      </div>

      <div className="container container-lg py-40">
        <div className="row g-4">
          {/* Checkout Form */}
          <div className="col-lg-7">
            <div className="skeleton-card" style={{ padding: "28px" }}>
              <div className="skeleton-title" style={{ width: "55%" }} />
              <div className="row g-3 mb-16">
                <div className="col-md-6">
                  <div className="skeleton-text" style={{ width: "60px", height: "12px" }} />
                  <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                </div>
                <div className="col-md-6">
                  <div className="skeleton-text" style={{ width: "50px", height: "12px" }} />
                  <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                </div>
              </div>
              <div className="mb-16">
                <div className="skeleton-text" style={{ width: "80px", height: "12px" }} />
                <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
              </div>
              <div className="mb-16">
                <div className="skeleton-text" style={{ width: "60px", height: "12px" }} />
                <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
              </div>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="skeleton-text" style={{ width: "40px", height: "12px" }} />
                  <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                </div>
                <div className="col-md-6">
                  <div className="skeleton-text" style={{ width: "70px", height: "12px" }} />
                  <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-5">
            <div className="skeleton-card" style={{ padding: "28px" }}>
              <div className="skeleton-title" style={{ width: "50%" }} />
              {[...Array(2)].map((_, i) => (
                <div key={i} className="d-flex gap-12 mb-16">
                  <div className="skeleton" style={{ width: "60px", height: "60px", borderRadius: "8px", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div className="skeleton-text" style={{ width: "80%" }} />
                    <div className="skeleton-text" style={{ width: "30%", marginBottom: 0 }} />
                  </div>
                </div>
              ))}
              <div style={{ height: "1px", background: "#f0f0f0", margin: "16px 0" }} />
              <div className="d-flex justify-content-between mb-12">
                <div className="skeleton-text" style={{ width: "25%", marginBottom: 0 }} />
                <div className="skeleton-text" style={{ width: "20%", marginBottom: 0 }} />
              </div>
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
