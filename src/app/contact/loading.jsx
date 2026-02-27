export default function Loading() {
  return (
    <div style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div style={{ background: "#eefff7", padding: "24px 0" }}>
        <div className="container container-lg">
          <div className="skeleton-text" style={{ width: "140px" }} />
        </div>
      </div>
      <div className="container container-lg py-60">
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="skeleton-card" style={{ padding: "32px" }}>
              <div className="skeleton-title" style={{ width: "60%" }} />
              <div className="skeleton-text" style={{ width: "90%" }} />
              <div className="skeleton-text" style={{ width: "80%" }} />
              {[...Array(3)].map((_, i) => (
                <div key={i} className="d-flex gap-12 mb-20 mt-24">
                  <div className="skeleton" style={{ width: "44px", height: "44px", borderRadius: "12px", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div className="skeleton-text" style={{ width: "40%" }} />
                    <div className="skeleton-text" style={{ width: "70%", marginBottom: 0 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-7">
            <div className="skeleton-card" style={{ padding: "32px" }}>
              <div className="skeleton-title" style={{ width: "50%" }} />
              <div className="row g-3 mb-16">
                <div className="col-md-6"><div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} /></div>
                <div className="col-md-6"><div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} /></div>
              </div>
              <div className="skeleton" style={{ height: "48px", borderRadius: "8px", marginBottom: "16px" }} />
              <div className="skeleton" style={{ height: "120px", borderRadius: "8px", marginBottom: "20px" }} />
              <div className="skeleton-btn" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
