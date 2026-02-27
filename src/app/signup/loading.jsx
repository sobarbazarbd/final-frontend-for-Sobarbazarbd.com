export default function Loading() {
  return (
    <section className="py-60" style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div className="container container-lg">
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-11">
            <div
              className="bg-white rounded-20 overflow-hidden d-flex flex-column flex-lg-row"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.07)" }}
            >
              {/* Left Panel Skeleton */}
              <div
                className="d-none d-lg-block"
                style={{ background: "#eefff7", width: "420px", flexShrink: 0, padding: "40px" }}
              >
                <div className="skeleton" style={{ width: "120px", height: "50px", marginBottom: "48px" }} />
                <div className="skeleton-title" style={{ width: "75%" }} />
                <div className="skeleton-text" style={{ width: "90%" }} />
                <div className="skeleton-text" style={{ width: "80%" }} />
                <div className="skeleton-text" style={{ width: "70%", marginTop: "32px" }} />
                <div className="skeleton-text" style={{ width: "85%" }} />
              </div>

              {/* Right Form Skeleton */}
              <div className="flex-grow-1 p-32 p-md-40 d-flex flex-column justify-content-center">
                <div className="skeleton-title" style={{ width: "160px", marginBottom: "8px" }} />
                <div className="skeleton-text" style={{ width: "200px", marginBottom: "28px" }} />

                <div className="row g-3 mb-20">
                  <div className="col-6">
                    <div className="skeleton" style={{ height: "44px", borderRadius: "8px" }} />
                  </div>
                  <div className="col-6">
                    <div className="skeleton" style={{ height: "44px", borderRadius: "8px" }} />
                  </div>
                </div>

                <div className="skeleton-text" style={{ width: "40px", margin: "0 auto 24px" }} />

                <div className="row g-3 mb-16">
                  <div className="col-md-6">
                    <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                  </div>
                  <div className="col-md-6">
                    <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                  </div>
                </div>
                <div className="row g-3 mb-16">
                  <div className="col-md-6">
                    <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                  </div>
                  <div className="col-md-6">
                    <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                  </div>
                </div>
                <div className="row g-3 mb-20">
                  <div className="col-md-6">
                    <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                  </div>
                  <div className="col-md-6">
                    <div className="skeleton" style={{ height: "48px", borderRadius: "8px" }} />
                  </div>
                </div>
                <div className="skeleton-btn" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
