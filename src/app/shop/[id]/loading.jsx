export default function Loading() {
  return (
    <div style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div style={{ background: "#eefff7", padding: "24px 0" }}>
        <div className="container container-lg">
          <div className="skeleton-text" style={{ width: "200px" }} />
        </div>
      </div>

      <div className="container container-lg py-40">
        {/* Store Header Skeleton */}
        <div className="skeleton-card mb-32" style={{ padding: "32px" }}>
          <div className="d-flex align-items-center gap-20">
            <div className="skeleton" style={{ width: "80px", height: "80px", borderRadius: "50%", flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div className="skeleton-title" style={{ width: "200px" }} />
              <div className="skeleton-text" style={{ width: "300px" }} />
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="row g-3">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="col-xl-3 col-lg-4 col-sm-6">
              <div className="skeleton-card">
                <div className="skeleton-img" />
                <div className="skeleton-text" style={{ width: "80%", marginTop: "12px" }} />
                <div className="skeleton-text" style={{ width: "40%" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
