export default function Loading() {
  return (
    <section className="py-60" style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div className="container container-lg">
        <div className="row g-4">
          {/* Left Panel */}
          <div className="col-lg-4 d-none d-lg-block">
            <div className="rounded-20" style={{ background: "#eefff7", padding: "32px", minHeight: "600px" }}>
              <div className="skeleton" style={{ width: "48px", height: "48px", borderRadius: "12px", marginBottom: "24px" }} />
              <div className="skeleton-title" style={{ width: "80%" }} />
              <div className="skeleton-text" style={{ width: "90%" }} />
              <div className="skeleton-text" style={{ width: "75%" }} />
              <div className="d-flex flex-column gap-16 mt-32">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="d-flex align-items-center gap-12">
                    <div className="skeleton" style={{ width: "18px", height: "18px", borderRadius: "50%", flexShrink: 0 }} />
                    <div className="skeleton-text" style={{ width: `${60 + i * 5}%`, marginBottom: 0 }} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="col-lg-8">
            <div className="bg-white rounded-20" style={{ padding: "32px", boxShadow: "0 2px 20px rgba(0,0,0,0.06)" }}>
              <div className="skeleton-title" style={{ width: "180px", margin: "0 auto 8px" }} />
              <div className="skeleton-text" style={{ width: "280px", margin: "0 auto 32px" }} />

              {/* Social buttons */}
              <div className="row g-3 mb-24">
                <div className="col-6">
                  <div className="skeleton" style={{ height: "44px", borderRadius: "8px" }} />
                </div>
                <div className="col-6">
                  <div className="skeleton" style={{ height: "44px", borderRadius: "8px" }} />
                </div>
              </div>

              <div className="skeleton-text" style={{ width: "100px", margin: "0 auto 28px" }} />

              {/* Form section 1 */}
              <div className="d-flex align-items-center gap-16 mb-24">
                <div className="skeleton" style={{ width: "44px", height: "44px", borderRadius: "12px", flexShrink: 0 }} />
                <div>
                  <div className="skeleton-text" style={{ width: "50px", height: "10px" }} />
                  <div className="skeleton-text" style={{ width: "140px", height: "16px", marginBottom: 0 }} />
                </div>
              </div>
              <div className="rounded-16" style={{ background: "#fafbfc", border: "1px solid #f0f0f0", padding: "24px" }}>
                <div className="row g-3 mb-16">
                  <div className="col-md-8">
                    <div className="skeleton-text" style={{ width: "80px", height: "12px" }} />
                    <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                  </div>
                  <div className="col-md-4">
                    <div className="skeleton-text" style={{ width: "70px", height: "12px" }} />
                    <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                  </div>
                </div>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="skeleton-text" style={{ width: "60px", height: "12px" }} />
                    <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                  </div>
                  <div className="col-md-6">
                    <div className="skeleton-text" style={{ width: "80px", height: "12px" }} />
                    <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="skeleton-btn" style={{ marginTop: "32px" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
