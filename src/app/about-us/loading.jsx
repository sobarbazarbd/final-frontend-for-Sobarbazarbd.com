export default function Loading() {
  return (
    <div style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div style={{ background: "#eefff7", padding: "24px 0" }}>
        <div className="container container-lg">
          <div className="skeleton-text" style={{ width: "120px" }} />
        </div>
      </div>
      <div className="container container-lg py-60">
        <div className="row align-items-center g-4 mb-60">
          <div className="col-lg-6">
            <div className="skeleton" style={{ width: "100%", height: "360px", borderRadius: "16px" }} />
          </div>
          <div className="col-lg-6">
            <div className="skeleton-title" style={{ width: "70%", height: "28px" }} />
            <div className="skeleton-text" style={{ width: "95%" }} />
            <div className="skeleton-text" style={{ width: "90%" }} />
            <div className="skeleton-text" style={{ width: "85%" }} />
            <div className="skeleton-text" style={{ width: "60%" }} />
          </div>
        </div>
        <div className="row g-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="col-lg-3 col-sm-6">
              <div className="skeleton-card text-center" style={{ padding: "28px" }}>
                <div className="skeleton" style={{ width: "56px", height: "56px", borderRadius: "50%", margin: "0 auto 16px" }} />
                <div className="skeleton-title" style={{ width: "50%", margin: "0 auto" }} />
                <div className="skeleton-text" style={{ width: "80%", margin: "0 auto" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
