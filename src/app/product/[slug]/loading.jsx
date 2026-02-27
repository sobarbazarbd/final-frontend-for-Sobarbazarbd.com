export default function Loading() {
  return (
    <div style={{ background: "#f5f7f6", minHeight: "80vh" }}>
      <div style={{ background: "#eefff7", padding: "24px 0" }}>
        <div className="container container-lg">
          <div className="skeleton-text" style={{ width: "240px" }} />
        </div>
      </div>

      <div className="container container-lg py-40">
        <div className="row g-4">
          {/* Product Images */}
          <div className="col-lg-6">
            <div className="skeleton" style={{ width: "100%", aspectRatio: "1", borderRadius: "16px", marginBottom: "16px" }} />
            <div className="d-flex gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton" style={{ width: "80px", height: "80px", borderRadius: "8px" }} />
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="col-lg-6">
            <div className="skeleton-title" style={{ width: "85%", height: "28px" }} />
            <div className="skeleton-title" style={{ width: "60%", height: "28px" }} />

            <div className="d-flex align-items-center gap-12 mb-20">
              <div className="skeleton" style={{ width: "100px", height: "16px", borderRadius: "4px" }} />
              <div className="skeleton-text" style={{ width: "60px", marginBottom: 0 }} />
            </div>

            <div className="d-flex align-items-center gap-12 mb-24">
              <div className="skeleton" style={{ width: "80px", height: "32px", borderRadius: "6px" }} />
              <div className="skeleton" style={{ width: "60px", height: "20px", borderRadius: "4px" }} />
            </div>

            <div className="skeleton-text" style={{ width: "100%" }} />
            <div className="skeleton-text" style={{ width: "90%" }} />
            <div className="skeleton-text" style={{ width: "75%" }} />

            {/* Variant selector */}
            <div className="d-flex gap-8 my-24">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton" style={{ width: "64px", height: "36px", borderRadius: "8px" }} />
              ))}
            </div>

            {/* Quantity + Buttons */}
            <div className="d-flex gap-12 mb-16">
              <div className="skeleton" style={{ width: "120px", height: "48px", borderRadius: "8px" }} />
            </div>
            <div className="d-flex gap-12">
              <div className="skeleton-btn" style={{ flex: 1 }} />
              <div className="skeleton-btn" style={{ flex: 1 }} />
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-60">
          <div className="skeleton-title" style={{ width: "180px", marginBottom: "24px" }} />
          <div className="row g-3">
            {[...Array(4)].map((_, i) => (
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
    </div>
  );
}
