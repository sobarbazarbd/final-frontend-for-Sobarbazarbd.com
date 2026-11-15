"use client";
import React from 'react'
import { useTranslation } from 'react-i18next'
import "@/context/i18nConfig"
import styles from "./newsletter-art.module.css"

const NewsletterOne = () => {
    const { t } = useTranslation();
    return (
        <div className="newsletter">
            <div className="container container-lg">
                <div className={`newsletter-box position-relative rounded-16 flex-align gap-16 flex-wrap z-1 ${styles.box}`}>
                    <img
                        src="/assets/images/banners/newsletter-products.png"
                        alt=""
                        className={styles.background}
                        loading="lazy"
                    />
                    <div className={`row align-items-center ${styles.row}`}>
                        <div className={styles.copy}>
                            <div className="">
                                <h2 className="text-white mb-12">
                                    {t("newsletter.heading")}
                                </h2>
                                <p className="text-white h5 mb-0">
                                    {t("newsletter.subheading")}
                                </p>
                                <form action="#" className="position-relative mt-40">
                                    <input
                                        type="text"
                                        className="form-control common-input rounded-pill text-white py-22 px-16 pe-144"
                                        placeholder={t("newsletter.placeholder")}
                                    />
                                    <button
                                        type="submit"
                                        className="btn btn-main-two rounded-pill position-absolute top-50 translate-middle-y inset-inline-end-0 me-10"
                                    >
                                        {t("newsletter.subscribe")}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default NewsletterOne
