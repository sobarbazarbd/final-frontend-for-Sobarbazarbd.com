export default function Loading() {
  return (
    <div style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      {/* Hero Skeleton */}
      <div style={{ background: "#eefff7", padding: "40px 0", minHeight: "450px" }}>
        <div className="container container-lg">
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="skeleton-title" style={{ width: "80%", height: "32px" }} />
              <div className="skeleton-text" style={{ width: "60%" }} />
              <div className="skeleton-text" style={{ width: "40%" }} />
              <div className="skeleton" style={{ width: "200px", height: "300px", marginTop: "24px", borderRadius: "16px" }} />
            </div>
            <div className="col-lg-4 d-none d-lg-block">
              <div className="skeleton" style={{ width: "100%", height: "340px", borderRadius: "16px" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Categories Skeleton */}
      <div className="container container-lg py-48">
        <div className="skeleton-title" style={{ width: "200px", margin: "0 auto 32px" }} />
        <div className="row g-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="col-lg-2 col-md-3 col-4">
              <div className="skeleton-card text-center">
                <div className="skeleton" style={{ width: "64px", height: "64px", borderRadius: "50%", margin: "0 auto 12px" }} />
                <div className="skeleton-text" style={{ width: "70%", margin: "0 auto" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Products Grid Skeleton */}
      <div className="container container-lg py-32">
        <div className="skeleton-title" style={{ width: "240px", marginBottom: "24px" }} />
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
