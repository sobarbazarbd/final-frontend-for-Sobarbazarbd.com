export default function Loading() {
  return (
    <div style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      {/* Breadcrumb Skeleton */}
      <div style={{ background: "#eefff7", padding: "24px 0" }}>
        <div className="container container-lg">
          <div className="skeleton-text" style={{ width: "200px" }} />
        </div>
      </div>

      <div className="container container-lg py-40">
        <div className="row g-4">
          {/* Sidebar Filter Skeleton */}
          <div className="col-lg-3 d-none d-lg-block">
            <div className="skeleton-card" style={{ padding: "24px" }}>
              <div className="skeleton-title" style={{ width: "60%" }} />
              {[...Array(5)].map((_, i) => (
                <div key={i} className="d-flex align-items-center gap-8 mb-12">
                  <div className="skeleton" style={{ width: "18px", height: "18px", borderRadius: "4px", flexShrink: 0 }} />
                  <div className="skeleton-text" style={{ width: `${60 + i * 5}%`, marginBottom: 0 }} />
                </div>
              ))}
              <div className="skeleton-title" style={{ width: "50%", marginTop: "24px" }} />
              <div className="skeleton" style={{ width: "100%", height: "6px", borderRadius: "3px" }} />
            </div>
          </div>

          {/* Products Grid */}
          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-24">
              <div className="skeleton-text" style={{ width: "120px", marginBottom: 0 }} />
              <div className="skeleton" style={{ width: "140px", height: "36px", borderRadius: "8px" }} />
            </div>
            <div className="row g-3">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="col-xl-4 col-sm-6">
                  <div className="skeleton-card">
                    <div className="skeleton-img" />
                    <div className="skeleton-text" style={{ width: "85%", marginTop: "12px" }} />
                    <div className="skeleton-text" style={{ width: "50%" }} />
                    <div className="skeleton-text" style={{ width: "35%", height: "12px" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
