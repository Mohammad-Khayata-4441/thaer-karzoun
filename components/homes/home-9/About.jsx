"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import OdometerComponent from "@/components/common/OdometerComponent";
export default function About() {
  return (
    <section className="about-us-area tmp-section-gapTop" id="about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="about-us-left-content-wrap bg-vactor-one">
              <div className="years-of-experience-card tmp-scroll-trigger tmp-fade-in animation-order-1">
                <h2 className="counter card-title">
                  <OdometerComponent max={5} /> +
                </h2>
                <p className="card-para">years of experience</p>
              </div>
              <div className="design-card tmp-scroll-trigger tmp-fade-in animation-order-2">
                <div className="design-card-img">
                  <div className="icon">
                    <i className="fa-sharp fa-thin fa-camera-movie" />
                  </div>
                </div>
                <div className="card-info">
                  <h3 className="card-title">Visual Content Creator</h3>
                  <p className="card-para">+1500 Projects</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-us-right-content-wrap">
              <div className="section-head text-align-left mb--50">
                <div className="section-sub-title tmp-scroll-trigger tmp-fade-in animation-order-1">
                  <span className="subtitle">About Me</span>
                </div>
                <h2 className="title split-collab text-capitalize tmp-scroll-trigger tmp-fade-in animation-order-2">
                  I create visual content <br /> that makes your story shine
                </h2>
                <p className="description tmp-scroll-trigger tmp-fade-in animation-order-3">
                  As a visual content creator, my mission is to turn your idea into photos and videos that grab attention and leave an impact.
                </p>
              </div>
              <div className="about-us-section-card row g-5">
                <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                  <div className="about-us-card tmponhover tmp-scroll-trigger tmp-fade-in animation-order-5">
                    <div className="card-head">
                      <div className="logo-img">

                        <i className="fa-sharp fa-thin fa-film" />

                      </div>
                      <h3 className="card-title"> Short Films Production</h3>
                    </div>
                    <p className="card-para">
                      Business consulting consul us to a provide expert advice
                      businesses
                    </p>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                  <div className="about-us-card tmponhover tmp-scroll-trigger tmp-fade-in animation-order-4">
                    <div className="card-head">
                      <div className="logo-img">
                        <i className="fa-sharp fa-thin fa-globe" />
                        {/* <Image
                          alt="logo"
                          src="/assets/images/about/logo-1.svg"
                          width={24}
                          height={24}
                        /> */}
                      </div>
                      <h3 className="card-title">Social Ads & Reels</h3>
                    </div>
                    <p className="card-para">
                      Each one showcases my approach and dedication to detail,
                      creativity
                    </p>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                  <div className="about-us-card tmponhover tmp-scroll-trigger tmp-fade-in animation-order-5">
                    <div className="card-head">
                      <div className="logo-img">

                        <i className="fa-sharp fa-thin fa-camera" />

                      </div>
                      <h3 className="card-title"> Product Photography</h3>
                    </div>
                    <p className="card-para">
                      Business consulting consul us to a provide expert advice
                      businesses
                    </p>
                  </div>
                </div>


                <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                  <div className="about-us-card tmponhover tmp-scroll-trigger tmp-fade-in animation-order-5">
                    <div className="card-head">
                      <div className="logo-img">

                        <i className="fa-sharp fa-thin fa-video" />
                      </div>
                      <h3 className="card-title"> Commercial and Business Videos</h3>
                    </div>
                    <p className="card-para">
                      Business consulting consul us to a provide expert advice
                      businesses
                    </p>
                  </div>
                </div>
              </div>
              <div className="about-btn mt--40 tmp-scroll-trigger tmp-fade-in animation-order-6">
                <Link
                  className="tmp-btn hover-icon-reverse radius-round"
                  href={`/about`}
                >
                  <span className="icon-reverse-wrapper">
                    <span className="btn-text">Read More About Me</span>
                    <span className="btn-icon">
                      <i className="fa-sharp fa-regular fa-arrow-right" />
                    </span>
                    <span className="btn-icon">
                      <i className="fa-sharp fa-regular fa-arrow-right" />
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <blockquote
        className="instagram-media"
        data-instgrm-permalink="https://www.instagram.com/reel/DHyhwp_iXIc/?igsh=ZHRuNXI4aTg2bHBq"
        data-instgrm-version="14"
        style={{
          background: "#FFF",
          border: "0",
          borderRadius: "3px",
          boxShadow: "0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)",
          margin: "1px",
          maxWidth: "540px",
          minWidth: "326px",
          padding: "0",
          width: "99.375%",
          height: "100vh"
        }}
      >
        <a
          href="https://www.instagram.com/reel/DHywp_iXIc"
          style={{
            background: "#FFFFFF",
            lineHeight: "0",
            padding: "0 0",
            textAlign: "center",
            textDecoration: "none",
            width: "100%"
          }}
          target="_blank"
          rel="noopener noreferrer"
        >
          View this post on Instagram
        </a>
      </blockquote> */}
    </section>
  );
}
