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
          {/* Sidebar */}
          <div className="col-lg-3 d-none d-lg-block">
            <div className="skeleton-card" style={{ padding: "24px" }}>
              <div className="d-flex align-items-center gap-12 mb-24">
                <div className="skeleton" style={{ width: "48px", height: "48px", borderRadius: "50%", flexShrink: 0 }} />
                <div>
                  <div className="skeleton-text" style={{ width: "100px", marginBottom: "4px" }} />
                  <div className="skeleton-text" style={{ width: "130px", height: "10px", marginBottom: 0 }} />
                </div>
              </div>
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton" style={{ height: "40px", borderRadius: "8px", marginBottom: "8px" }} />
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="col-lg-9">
            {/* Stats Cards */}
            <div className="row g-3 mb-32">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="col-sm-6 col-xl-3">
                  <div className="skeleton-card" style={{ padding: "20px" }}>
                    <div className="skeleton" style={{ width: "40px", height: "40px", borderRadius: "10px", marginBottom: "12px" }} />
                    <div className="skeleton-text" style={{ width: "40%", height: "20px" }} />
                    <div className="skeleton-text" style={{ width: "60%", height: "12px", marginBottom: 0 }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Table Skeleton */}
            <div className="skeleton-card" style={{ padding: "24px" }}>
              <div className="skeleton-title" style={{ width: "150px", marginBottom: "20px" }} />
              <div className="skeleton" style={{ height: "40px", borderRadius: "8px", marginBottom: "4px", background: "#f0f0f0" }} />
              {[...Array(5)].map((_, i) => (
                <div key={i} className="skeleton" style={{ height: "52px", borderRadius: "4px", marginBottom: "4px" }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
