export default function Loading() {
  return (
    <div style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div style={{ background: "#eefff7", padding: "24px 0" }}>
        <div className="container container-lg">
          <div className="skeleton-text" style={{ width: "180px" }} />
        </div>
      </div>

      <div className="container container-lg py-40">
        {/* Subcategory Slider Skeleton */}
        <div className="skeleton-title" style={{ width: "220px", marginBottom: "24px" }} />
        <div className="d-flex gap-16 overflow-hidden mb-40">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton-card text-center" style={{ minWidth: "180px", padding: "20px" }}>
              <div className="skeleton" style={{ width: "80px", height: "80px", borderRadius: "12px", margin: "0 auto 12px" }} />
              <div className="skeleton-text" style={{ width: "70%", margin: "0 auto" }} />
            </div>
          ))}
        </div>

        {/* Subcategory Grid Skeleton */}
        <div className="skeleton-title" style={{ width: "180px", marginBottom: "24px" }} />
        <div className="row g-3 mb-40">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="col-lg-2 col-md-3 col-4">
              <div className="skeleton-card text-center">
                <div className="skeleton" style={{ width: "64px", height: "64px", borderRadius: "50%", margin: "0 auto 12px" }} />
                <div className="skeleton-text" style={{ width: "60%", margin: "0 auto" }} />
              </div>
            </div>
          ))}
        </div>

        {/* Products Grid */}
        <div className="skeleton-title" style={{ width: "200px", marginBottom: "24px" }} />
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
