export default function Loading() {
  return (
    <div style={{ minHeight: "80vh" }}>
      {/* Hero Skeleton */}
      <div style={{ background: "#eefff7", padding: "60px 0", minHeight: "480px" }}>
        <div className="container container-lg">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6">
              <div className="skeleton" style={{ width: "140px", height: "30px", borderRadius: "20px", marginBottom: "16px" }} />
              <div className="skeleton-title" style={{ width: "90%", height: "36px" }} />
              <div className="skeleton-title" style={{ width: "70%", height: "36px" }} />
              <div className="skeleton-text" style={{ width: "80%", marginTop: "12px" }} />
              <div className="skeleton-text" style={{ width: "60%" }} />
              <div className="d-flex gap-12 mt-24">
                <div className="skeleton" style={{ width: "180px", height: "52px", borderRadius: "30px" }} />
                <div className="skeleton" style={{ width: "180px", height: "52px", borderRadius: "30px" }} />
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <div className="skeleton" style={{ width: "100%", height: "320px", borderRadius: "24px" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Why Sell Section Skeleton */}
      <div className="container container-lg py-60">
        <div className="skeleton-title" style={{ width: "200px", margin: "0 auto 40px", textAlign: "center" }} />
        <div className="row g-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="col-lg-3 col-sm-6">
              <div className="skeleton-card text-center" style={{ padding: "32px 20px" }}>
                <div className="skeleton" style={{ width: "56px", height: "56px", borderRadius: "16px", margin: "0 auto 16px" }} />
                <div className="skeleton-title" style={{ width: "60%", margin: "0 auto 8px" }} />
                <div className="skeleton-text" style={{ width: "80%", margin: "0 auto" }} />
                <div className="skeleton-text" style={{ width: "70%", margin: "0 auto" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Steps Section Skeleton */}
      <div style={{ background: "#f8faf9", padding: "60px 0" }}>
        <div className="container container-lg">
          <div className="skeleton-title" style={{ width: "240px", margin: "0 auto 40px" }} />
          <div className="row g-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="col-lg-3 col-sm-6">
                <div className="skeleton-card" style={{ padding: "24px", textAlign: "center" }}>
                  <div className="skeleton" style={{ width: "48px", height: "48px", borderRadius: "50%", margin: "0 auto 16px" }} />
                  <div className="skeleton-title" style={{ width: "50%", margin: "0 auto 8px" }} />
                  <div className="skeleton-text" style={{ width: "85%", margin: "0 auto" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
