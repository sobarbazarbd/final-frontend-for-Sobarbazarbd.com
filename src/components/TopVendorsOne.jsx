"use client";
import React from "react";
import Link from "next/link";

const TopVendorsOne = ({ data }) => {
  // Keep RAKAMARI visible even if API stores are empty
  const rokomariStore = {
    id: "rokomari",
    name: "RAKAMARI",
    logo: "/assets/images/thumbs/rokomari-logo.png",
    isExclusive: true
  };

  const apiVendors = Array.isArray(data) ? data : [];
  const hasRakamariFromApi = apiVendors.some(
    (vendor) =>
      String(vendor?.id || "").toLowerCase() === "rokomari" ||
      String(vendor?.name || "").trim().toLowerCase() === "rakamari"
  );

  const middleIndex = Math.floor(apiVendors.length / 2);
  const vendors = hasRakamariFromApi
    ? apiVendors
    : [
        ...apiVendors.slice(0, middleIndex),
        rokomariStore,
        ...apiVendors.slice(middleIndex),
      ];

  return (
    <section className='top-vendors py-80'>
      <div className='container container-lg'>
        <div className='section-heading'>
          <div className='flex-between flex-wrap gap-8'>
            <h5 className='mb-0'>Weekly Top Shop</h5>
            <Link
              href='/vendor'
              className='text-sm fw-medium text-gray-700 hover-text-main-600 hover-text-decoration-underline'
            >
              All Vendors
            </Link>
          </div>
        </div>
        <div className='row gy-4 vendor-card-wrapper'>
          {vendors.map((vendor, index) => (
            <div key={vendor.id} className='col-xxl-3 col-lg-4 col-sm-6 col-6'>
              <Link href={vendor.isExclusive ? '/rokomari' : `/shop?store=${vendor.id}`}>
                <div className='vendor-card text-center px-16 pb-24 cursor-pointer'>
                  <div className='position-relative'>
                    <div
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: '2px solid #f0f0f0',
                        backgroundColor: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '12px auto',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                      }}
                    >
                      <img
                        src={vendor.logo || '/assets/images/thumbs/vendor-logo2.png'}
                        alt={vendor.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/assets/images/thumbs/vendor-logo2.png';
                        }}
                      />
                    </div>
                    <h6 className='title mt-8'>
                      {vendor.name}
                      {vendor.isExclusive && (
                        <span className="badge bg-danger-600 text-white text-10 ms-8 rounded-pill px-8 py-2">
                          Exclusive
                        </span>
                      )}
                    </h6>
                    <span className='text-heading text-sm d-block'>
                      {vendor.isExclusive ? 'Fast Delivery' : 'Delivery by 6:15am'}
                    </span>
                  </div>
                  <div className='vendor-card__list mt-22 flex-center flex-wrap gap-8'>
                    {(vendor.isExclusive
                      ? [
                          "/assets/images/thumbs/rakamari/cat-1.png",
                          "/assets/images/thumbs/rakamari/cat-2.png",
                          "/assets/images/thumbs/rakamari/cat-3.png",
                          "/assets/images/thumbs/rakamari/cat-4.png",
                          "/assets/images/thumbs/rakamari/cat-5.png",
                          "/assets/images/thumbs/rakamari/cat-6.png",
                          "/assets/images/thumbs/rakamari/cat-7.png",
                        ]
                      : (vendor.showcase_images && vendor.showcase_images.length > 0
                          ? vendor.showcase_images.map((img) => img.image)
                          : [
                              "/assets/images/thumbs/vendor-img1.png",
                              "/assets/images/thumbs/vendor-img2.png",
                              "/assets/images/thumbs/vendor-img3.png",
                              "/assets/images/thumbs/vendor-img4.png",
                              "/assets/images/thumbs/vendor-img5.png",
                            ]
                        )
                    ).map((src, i) => (
                      <div key={i} className='vendor-card__item bg-white rounded-circle flex-center'>
                        <img src={src} alt='' />
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 575px) {
          .vendor-card {
            min-height: auto !important;
            padding: 12px 8px 12px !important;
          }
          .vendor-card .title {
            font-size: 13px !important;
            margin-top: 16px !important;
          }
          .vendor-card__list {
            gap: 4px !important;
            margin-top: 12px !important;
          }
          .vendor-card__item {
            max-width: 36px !important;
            max-height: 36px !important;
          }
          .vendor-card__logo {
            max-width: 50px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default TopVendorsOne;
