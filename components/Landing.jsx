"use client";

import { Fragment, useEffect } from "react";
import { reviews, faqs } from "../lib/content";
import { BOOK_URL } from "../lib/site";

// One page landing for Sunblock Property. Copy lives here; reviews and FAQs live in lib/content.js.
export default function Landing() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Hero background video: muted loop, paused when the visitor prefers reduced motion.
    const v = document.getElementById("heroVid");
    const sync = () => {
      if (!v) return;
      v.muted = true;
      if (reduce.matches) v.pause();
      else v.play().catch(() => {});
    };
    sync();
    reduce.addEventListener("change", sync);

    // Count the stats up once when they scroll into view.
    let io;
    if (!reduce.matches && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            const el = e.target;
            const to = parseFloat(el.dataset.to);
            const dec = parseInt(el.dataset.dec, 10);
            const suf = el.dataset.suf || "";
            const t0 = performance.now();
            const step = (t) => {
              const k = Math.min(1, (t - t0) / 1400);
              el.textContent =
                (to * (1 - Math.pow(1 - k, 3))).toFixed(dec) + suf;
              if (k < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.6 },
      );
      document.querySelectorAll("[data-to]").forEach((el) => io.observe(el));
    }
    return () => {
      reduce.removeEventListener("change", sync);
      if (io) io.disconnect();
    };
  }, []);

  return (
    <div
      style={{
        fontFamily: "var(--font-body)",
        color: "#14201b",
        fontSize: "16px",
        lineHeight: "1.6",
        overflowX: "clip",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: "0",
          zIndex: "20",
          padding: "14px 16px",
          display: "flex",
          justifyContent: "center",
          height: "88px",
        }}
      >
        <nav
          aria-label="Main"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(10px, 2vw, 22px)",
            background: "#0f3d2e",
            color: "#ffffff",
            borderRadius: "999px",
            padding: "8px 8px 8px 22px",
            maxWidth: "100%",
            boxShadow: "0 10px 30px rgba(0,0,0,.25)",
          }}
        >
          <a
            href="#top"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: "700",
              fontSize: "18px",
              color: "#ffffff",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            {"Sunblock"}
            <span style={{ color: "#f9a35c" }}>{"Property"}</span>
          </a>
          <div
            className="navl"
            style={{
              alignItems: "center",
              gap: "22px",
              paddingLeft: "22px",
              borderLeft: "1px solid rgba(255,255,255,.25)",
              fontSize: "14.5px",
              fontWeight: "500",
            }}
          >
            <a href="#why" style={{ color: "#ffffff", textDecoration: "none" }}>
              {"Why us"}
            </a>
            <a
              href="#kaushi"
              style={{ color: "#ffffff", textDecoration: "none" }}
            >
              {"About Kaushi"}
            </a>
            <a
              href="#process"
              style={{ color: "#ffffff", textDecoration: "none" }}
            >
              {"How it works"}
            </a>
            <a
              href="#seminars"
              style={{ color: "#ffffff", textDecoration: "none" }}
            >
              {"Seminars"}
            </a>
            <a href="#faq" style={{ color: "#ffffff", textDecoration: "none" }}>
              {"FAQ"}
            </a>
          </div>
          <a
            className="btn"
            href={BOOK_URL}
            style={{
              background: "#f47b20",
              color: "#1b1206",
              fontWeight: "700",
              fontSize: "14.5px",
              textDecoration: "none",
              padding: "11px 18px",
              borderRadius: "999px",
              whiteSpace: "nowrap",
              minHeight: "44px",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            {"Book a call"}
          </a>
        </nav>
      </div>
      <header
        id="top"
        style={{
          position: "relative",
          marginTop: "-88px",
          background: "#0a2a1f",
          color: "#ffffff",
          overflow: "hidden",
        }}
      >
        <video
          id="heroVid"
          className="hv"
          aria-hidden="true"
          tabIndex="-1"
          src="/media/hero-loop.mp4"
          poster="/media/hero-poster.jpg"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          style={{
            position: "absolute",
            top: "0",
            width: "100%",
            maxWidth: "none",
            objectFit: "cover",
          }}
        ></video>
        <div
          className="shade"
          aria-hidden="true"
          style={{ position: "absolute", inset: "0" }}
        ></div>
        <div
          className="hfc pill"
          style={{
            position: "absolute",
            left: "clamp(16px, 4vw, 48px)",
            bottom: "36px",
            alignItems: "center",
            gap: "12px",
            background: "rgba(255,255,255,.94)",
            color: "#14201b",
            borderRadius: "18px",
            padding: "12px 18px 12px 14px",
            boxShadow: "0 14px 34px rgba(0,0,0,.28)",
          }}
        >
          <span
            className="pulse"
            aria-hidden="true"
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#f47b20",
              boxShadow: "0 0 0 0 rgba(244,123,32,.6)",
            }}
          ></span>
          <span
            style={{
              display: "flex",
              flexDirection: "column",
              lineHeight: "1.3",
            }}
          >
            <strong
              style={{ fontFamily: "var(--font-display)", fontSize: "16px" }}
            >
              {"Kaushi"}
            </strong>
            <span style={{ fontSize: "13px", color: "#55615b" }}>
              {"Founder and licensed buyer's agent"}
            </span>
          </span>
        </div>
        <div
          className="heroin"
          style={{
            position: "relative",
            maxWidth: "1200px",
            margin: "0 auto",
            paddingLeft: "clamp(16px, 4vw, 40px)",
            paddingRight: "clamp(16px, 4vw, 40px)",
            paddingBottom: "clamp(48px, 7vw, 96px)",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <div
            style={{
              width: "min(620px, 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "22px",
            }}
          >
            <h1
              className="rise"
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontWeight: "600",
                fontSize: "clamp(36px, 5.2vw, 68px)",
                lineHeight: "1.04",
                letterSpacing: "-0.025em",
                textWrap: "balance",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  fontWeight: "600",
                  letterSpacing: "0.02em",
                  color: "#f9a35c",
                  marginBottom: "16px",
                  lineHeight: "1.4",
                }}
              >
                {
                  "Buyer's agent for migrants and first home buyers in Australia"
                }
              </span>
              {"Property advice that works for you. Not for the developer."}
            </h1>
            <p
              className="rise"
              style={{
                margin: "0",
                fontSize: "clamp(16px, 1.5vw, 19px)",
                color: "#dbe7e1",
                maxWidth: "52ch",
                animationDelay: ".1s",
              }}
            >
              {
                "If you are a migrant in Australia, you have probably been given a lot of advice about property. Most of it was designed to help someone else. We help you find the right property, in the right suburb, for your situation."
              }
            </p>
            <div
              className="rise"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "18px",
                animationDelay: ".2s",
              }}
            >
              <a
                className="btn"
                href={BOOK_URL}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  background: "#f47b20",
                  color: "#1b1206",
                  fontWeight: "700",
                  textDecoration: "none",
                  padding: "8px 8px 8px 24px",
                  borderRadius: "999px",
                  minHeight: "52px",
                }}
              >
                {"Book your free first call"}
                <span
                  className="arr"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "#0f3d2e",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2"
                  >
                    <path d="M3 11 11 3M5 3h6v6" />
                  </svg>
                </span>
              </a>
              <a
                href="#kaushi"
                style={{
                  fontWeight: "600",
                  color: "#ffffff",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  minHeight: "44px",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="34"
                  height="34"
                  viewBox="0 0 34 34"
                >
                  <circle
                    cx="17"
                    cy="17"
                    r="16"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <path d="M14 11.5v11l9-5.5z" fill="#ffffff" />
                </svg>
                {"Watch Kaushi explain"}
              </a>
            </div>
            <p
              className="rise"
              style={{
                margin: "0",
                fontSize: "14.5px",
                color: "#c4d6cd",
                animationDelay: ".3s",
              }}
            >
              <span
                aria-hidden="true"
                style={{ color: "#f9a35c", letterSpacing: "2px" }}
              >
                {"★★★★★"}
              </span>
              {" Rated 5.0 out of 5. Trusted by 50+ clients."}
            </p>
          </div>
        </div>
      </header>
      <section
        aria-label="Sunblock Property in numbers"
        style={{ background: "#ffffff", borderBottom: "1px solid #e4e6e0" }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "30px clamp(16px, 4vw, 40px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "22px 32px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "40px",
                fontWeight: "600",
                lineHeight: "1",
                fontVariantNumeric: "tabular-nums",
              }}
              data-to="12"
              data-suf="+"
              data-dec="0"
            >
              {"12+"}
            </span>
            <span
              style={{
                fontSize: "13px",
                color: "#55615b",
                lineHeight: "1.35",
                textTransform: "uppercase",
                letterSpacing: ".06em",
              }}
            >
              {"Years of"}
              <br />
              {"experience"}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "40px",
                fontWeight: "600",
                lineHeight: "1",
                fontVariantNumeric: "tabular-nums",
              }}
              data-to="50"
              data-suf="+"
              data-dec="0"
            >
              {"50+"}
            </span>
            <span
              style={{
                fontSize: "13px",
                color: "#55615b",
                lineHeight: "1.35",
                textTransform: "uppercase",
                letterSpacing: ".06em",
              }}
            >
              {"Clients"}
              <br />
              {"supported"}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "40px",
                fontWeight: "600",
                lineHeight: "1",
                fontVariantNumeric: "tabular-nums",
              }}
              data-to="5"
              data-suf=""
              data-dec="1"
            >
              {"5.0"}
            </span>
            <span
              style={{
                fontSize: "13px",
                color: "#55615b",
                lineHeight: "1.35",
                textTransform: "uppercase",
                letterSpacing: ".06em",
              }}
            >
              {"Average"}
              <br />
              {"client rating"}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "40px",
                fontWeight: "600",
                lineHeight: "1",
                whiteSpace: "nowrap",
              }}
            >
              {"4 to 8"}
            </span>
            <span
              style={{
                fontSize: "13px",
                color: "#55615b",
                lineHeight: "1.35",
                textTransform: "uppercase",
                letterSpacing: ".06em",
              }}
            >
              {"Weeks to buy,"}
              <br />
              {"typically"}
            </span>
          </div>
        </div>
      </section>
      <div
        aria-hidden="true"
        style={{
          background: "#0f3d2e",
          color: "#ffffff",
          overflow: "hidden",
          padding: "16px 0",
        }}
      >
        <div
          className="mq"
          style={{
            display: "flex",
            gap: "28px",
            width: "max-content",
            fontFamily: "var(--font-display)",
            fontWeight: "600",
            fontSize: "18px",
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Strategy"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Suburb research"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Off market access"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Due diligence"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Negotiation"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Broker coordination"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Conveyancer coordination"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Remote buying support"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Strategy"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Suburb research"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Off market access"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Due diligence"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Negotiation"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Broker coordination"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Conveyancer coordination"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "28px",
            }}
          >
            {"Remote buying support"}
            <i
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#f47b20",
              }}
            ></i>
          </span>
        </div>
      </div>
      <section
        id="pain"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(56px, 8vw, 104px) clamp(16px, 4vw, 40px) 0",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "20px 60px",
            marginBottom: "36px",
          }}
        >
          <h2
            className="rv"
            style={{
              margin: "0",
              fontFamily: "var(--font-display)",
              fontWeight: "600",
              fontSize: "clamp(28px, 3.6vw, 44px)",
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
              maxWidth: "18ch",
            }}
          >
            {
              "Buying property in Australia as a migrant. Does this sound familiar?"
            }
          </h2>
          <p style={{ margin: "0", color: "#55615b", maxWidth: "42ch" }}>
            {
              "You work hard and you earn well. You still feel like everyone else understands the property market better than you do."
            }
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: "18px",
          }}
        >
          <div
            className="lift rv"
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "44px",
                lineHeight: ".6",
                color: "#f47b20",
                paddingTop: "14px",
              }}
            >
              {"“"}
            </span>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "21px",
                fontWeight: "600",
                lineHeight: "1.25",
              }}
            >
              {"Everyone has advice for me, and none of it matches."}
            </p>
            <p style={{ margin: "0", color: "#55615b", fontSize: "15px" }}>
              {
                "Friends, agents and social media all point you somewhere different."
              }
            </p>
          </div>
          <div
            className="lift rv"
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "44px",
                lineHeight: ".6",
                color: "#f47b20",
                paddingTop: "14px",
              }}
            >
              {"“"}
            </span>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "21px",
                fontWeight: "600",
                lineHeight: "1.25",
              }}
            >
              {"I was told this deal is the opportunity of a lifetime."}
            </p>
            <p style={{ margin: "0", color: "#55615b", fontSize: "15px" }}>
              {
                "Off the plan and house and land packages are often sold this way."
              }
            </p>
          </div>
          <div
            className="lift rv"
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "44px",
                lineHeight: ".6",
                color: "#f47b20",
                paddingTop: "14px",
              }}
            >
              {"“"}
            </span>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "21px",
                fontWeight: "600",
                lineHeight: "1.25",
              }}
            >
              {"I earn well, but I still have no clear picture."}
            </p>
            <p style={{ margin: "0", color: "#55615b", fontSize: "15px" }}>
              {"What to buy, where to buy and what to stay away from."}
            </p>
          </div>
          <div
            className="lift rv"
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "44px",
                lineHeight: ".6",
                color: "#f47b20",
                paddingTop: "14px",
              }}
            >
              {"“"}
            </span>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "21px",
                fontWeight: "600",
                lineHeight: "1.25",
              }}
            >
              {"I am new here. I do not know which suburbs to trust."}
            </p>
            <p style={{ margin: "0", color: "#55615b", fontSize: "15px" }}>
              {
                "You did not grow up with this market, and nobody explains it plainly."
              }
            </p>
          </div>
          <div
            className="lift rv"
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "44px",
                lineHeight: ".6",
                color: "#f47b20",
                paddingTop: "14px",
              }}
            >
              {"“"}
            </span>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "21px",
                fontWeight: "600",
                lineHeight: "1.25",
              }}
            >
              {"I live overseas and cannot inspect anything myself."}
            </p>
            <p style={{ margin: "0", color: "#55615b", fontSize: "15px" }}>
              {
                "Buying from another country feels like a risk you cannot control."
              }
            </p>
          </div>
          <div
            className="lift rv"
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "44px",
                lineHeight: ".6",
                color: "#f47b20",
                paddingTop: "14px",
              }}
            >
              {"“"}
            </span>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "21px",
                fontWeight: "600",
                lineHeight: "1.25",
              }}
            >
              {"I keep waiting for the right time."}
            </p>
            <p style={{ margin: "0", color: "#55615b", fontSize: "15px" }}>
              {
                "And every year the same property costs more than it did before."
              }
            </p>
          </div>
        </div>
      </section>
      <section
        id="why"
        style={{
          background: "#0f3d2e",
          color: "#ffffff",
          marginTop: "clamp(56px, 8vw, 104px)",
          padding: "clamp(56px, 8vw, 104px) 0",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 clamp(16px, 4vw, 40px)",
            display: "flex",
            flexDirection: "column",
            gap: "56px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "36px 60px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                flex: "1 1 380px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <h2
                className="rv"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-display)",
                  fontWeight: "600",
                  fontSize: "clamp(28px, 3.6vw, 44px)",
                  lineHeight: "1.1",
                  letterSpacing: "-0.02em",
                  maxWidth: "16ch",
                }}
              >
                {"The real problem is who pays the person advising you"}
              </h2>
              <p style={{ margin: "0", color: "#d5e3dc", maxWidth: "52ch" }}>
                {
                  "Many people who recommend a property are paid by the developer who is selling it. The builder takes that commission out of their profit, and you carry the cost in the price. You just do not see it."
                }
              </p>
              <p style={{ margin: "0", color: "#d5e3dc", maxWidth: "52ch" }}>
                {
                  "That system is designed to keep buyers in the dark. Sunblock Property was built to solve that problem."
                }
              </p>
            </div>
            <div
              className="lift rv"
              style={{
                flex: "1 1 320px",
                background: "#f47b20",
                color: "#1b1206",
                borderRadius: "28px",
                padding: "clamp(26px, 4vw, 44px)",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: "600",
                  fontSize: "clamp(34px, 4.6vw, 58px)",
                  lineHeight: "1",
                  letterSpacing: "-0.02em",
                }}
              >
                {"$35,000 to $50,000"}
              </div>
              <p style={{ margin: "0", fontWeight: "500", maxWidth: "40ch" }}>
                {
                  "The commission a developer can pay on a single off the plan or house and land sale. It is built into the price you are quoted."
                }
              </p>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "36px 40px",
              borderTop: "1px solid rgba(255,255,255,.2)",
              paddingTop: "44px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: "600",
                  color: "#f9a35c",
                }}
              >
                {"01"}
              </span>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-display)",
                  fontSize: "22px",
                  fontWeight: "600",
                  lineHeight: "1.2",
                }}
              >
                {"Not a single dollar from vendors or developers"}
              </h3>
              <p style={{ margin: "0", color: "#d5e3dc", fontSize: "15px" }}>
                {
                  "We do not accept commissions from the people selling the property. Ever."
                }
              </p>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: "600",
                  color: "#f9a35c",
                }}
              >
                {"02"}
              </span>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-display)",
                  fontSize: "22px",
                  fontWeight: "600",
                  lineHeight: "1.2",
                }}
              >
                {"Our fee comes from you"}
              </h3>
              <p style={{ margin: "0", color: "#d5e3dc", fontSize: "15px" }}>
                {
                  "That is the only way we can tell you the truth about a property."
                }
              </p>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: "600",
                  color: "#f9a35c",
                }}
              >
                {"03"}
              </span>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-display)",
                  fontSize: "22px",
                  fontWeight: "600",
                  lineHeight: "1.2",
                }}
              >
                {"What you need to hear"}
              </h3>
              <p style={{ margin: "0", color: "#d5e3dc", fontSize: "15px" }}>
                {
                  "We will not tell you what you want to hear. We will tell you what you need to hear."
                }
              </p>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: "600",
                  color: "#f9a35c",
                }}
              >
                {"04"}
              </span>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-display)",
                  fontSize: "22px",
                  fontWeight: "600",
                  lineHeight: "1.2",
                }}
              >
                {"Suburbs chosen on data"}
              </h3>
              <p style={{ margin: "0", color: "#d5e3dc", fontSize: "15px" }}>
                {
                  "Population growth, infrastructure, jobs and limited supply decide where you buy."
                }
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="kaushi"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(56px, 8vw, 104px) clamp(16px, 4vw, 40px) 0",
          display: "flex",
          flexDirection: "column",
          gap: "22px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "22px" }}>
          <div
            className="zoom rv"
            style={{
              flex: "1 1 320px",
              borderRadius: "24px",
              aspectRatio: "4 / 5",
              maxHeight: "640px",
            }}
          >
            <img
              src="/media/kaushi-portrait.jpg"
              alt="Kaushi, founder of Sunblock Property and licensed buyer's agent"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 30%",
              }}
            />
          </div>
          <div
            style={{
              flex: "1.3 1 380px",
              background: "#ffffff",
              borderRadius: "24px",
              padding: "clamp(26px, 4vw, 48px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "16px",
            }}
          >
            <h2
              className="rv"
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontWeight: "600",
                fontSize: "clamp(28px, 3.6vw, 44px)",
                lineHeight: "1.1",
                letterSpacing: "-0.02em",
              }}
            >
              {"Meet Kaushi, the buyer's agent on your side"}
            </h2>
            <p style={{ margin: "0", color: "#55615b", maxWidth: "54ch" }}>
              {
                "Kaushi is a licensed buyer's agent and a finance and mortgage broker. She knows how property deals are packaged before they ever reach a buyer, and she uses that knowledge for migrants, expats and busy professional families."
              }
            </p>
            <p style={{ margin: "0", color: "#55615b", maxWidth: "54ch" }}>
              {
                "She built Sunblock Property to give you a calm, analytical way to buy. You get straight answers on what suits you, which suburbs to target and what to stay away from."
              }
            </p>
            <ul
              style={{
                listStyle: "none",
                margin: "6px 0 0",
                padding: "0",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "10px 20px",
                fontWeight: "600",
              }}
            >
              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#f47b20",
                    flex: "none",
                  }}
                ></span>
                {"Licensed buyer's agent"}
              </li>
              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#f47b20",
                    flex: "none",
                  }}
                ></span>
                {"Finance and mortgage broker"}
              </li>
              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#f47b20",
                    flex: "none",
                  }}
                ></span>
                {"Wealth strategist"}
              </li>
              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#f47b20",
                    flex: "none",
                  }}
                ></span>
                {"Host of Migrant to Property Owner"}
              </li>
            </ul>
          </div>
        </div>
        <div
          style={{
            background: "#0f3d2e",
            color: "#ffffff",
            borderRadius: "24px",
            padding: "clamp(16px, 2.4vw, 28px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "24px 40px",
          }}
        >
          <video
            controls
            playsInline
            preload="none"
            poster="/media/vsl-poster.jpg"
            src="/media/vsl-full.mp4"
            aria-label="Kaushi explains why most property advice was not designed for migrants"
            style={{
              flex: "2 1 460px",
              minWidth: "0",
              width: "100%",
              aspectRatio: "16 / 9",
              borderRadius: "16px",
              background: "#0a2a1f",
            }}
          ></video>
          <div
            style={{
              flex: "1 1 260px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              padding: "8px",
            }}
          >
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "26px",
                fontWeight: "600",
                lineHeight: "1.15",
              }}
            >
              {"Two minutes that explain how the system really works"}
            </h3>
            <p style={{ margin: "0", color: "#d5e3dc", fontSize: "15px" }}>
              {
                "Kaushi walks through who gets paid when you buy, and how Sunblock does it differently."
              }
            </p>
          </div>
        </div>
      </section>
      <section
        id="services"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(56px, 8vw, 104px) clamp(16px, 4vw, 40px) 0",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "20px 60px",
            marginBottom: "36px",
          }}
        >
          <h2
            className="rv"
            style={{
              margin: "0",
              fontFamily: "var(--font-display)",
              fontWeight: "600",
              fontSize: "clamp(28px, 3.6vw, 44px)",
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
              maxWidth: "17ch",
            }}
          >
            {"The right property, in the right suburb, for your situation"}
          </h2>
          <p style={{ margin: "0", color: "#55615b", maxWidth: "42ch" }}>
            {
              "We look at your full picture first. Then we plan one property at a time, whether it is your first home or your next investment."
            }
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "18px",
          }}
        >
          <div
            className="lift rv"
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "22px",
              minHeight: "300px",
            }}
          >
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                fontWeight: "600",
              }}
            >
              {"What we handle for you"}
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                alignItems: "center",
                marginTop: "auto",
              }}
            >
              <span
                className="pill"
                style={{
                  "--r": "-5deg",
                  transform: "rotate(-5deg)",
                  background: "#0f3d2e",
                  color: "#ffffff",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  fontWeight: "600",
                  fontSize: "15px",
                }}
              >
                {"Strategy"}
              </span>
              <span
                className="pill"
                style={{
                  "--r": "3deg",
                  transform: "rotate(3deg)",
                  border: "1.5px solid #0f3d2e",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  fontWeight: "600",
                  fontSize: "15px",
                  animationDelay: ".6s",
                }}
              >
                {"Suburb research"}
              </span>
              <span
                className="pill"
                style={{
                  "--r": "8deg",
                  transform: "rotate(8deg)",
                  background: "#f47b20",
                  color: "#1b1206",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  fontWeight: "600",
                  fontSize: "15px",
                  animationDelay: "1.2s",
                }}
              >
                {"Off market access"}
              </span>
              <span
                className="pill"
                style={{
                  "--r": "-3deg",
                  transform: "rotate(-3deg)",
                  border: "1.5px solid #0f3d2e",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  fontWeight: "600",
                  fontSize: "15px",
                  animationDelay: "1.8s",
                }}
              >
                {"Due diligence"}
              </span>
              <span
                className="pill"
                style={{
                  "--r": "4deg",
                  transform: "rotate(4deg)",
                  background: "#0f3d2e",
                  color: "#ffffff",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  fontWeight: "600",
                  fontSize: "15px",
                  animationDelay: "2.4s",
                }}
              >
                {"Negotiation"}
              </span>
            </div>
          </div>
          <div
            className="zoom lift rv"
            style={{
              borderRadius: "24px",
              minHeight: "300px",
              position: "relative",
            }}
          >
            <img
              src="/media/kaushi-handover.jpg"
              alt="Kaushi handing a settlement gift to a client"
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "35% 30%",
              }}
              loading="lazy"
            />
          </div>
          <div
            className="lift rv"
            style={{
              background: "#0f3d2e",
              color: "#ffffff",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "22px",
              minHeight: "300px",
            }}
          >
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "28px",
                fontWeight: "600",
                lineHeight: "1.15",
              }}
            >
              {"You do not need 20 properties to retire well."}
            </p>
            <p style={{ margin: "0", color: "#d5e3dc" }}>
              {
                "You need the right ones, chosen correctly. We show you the path and make sure you get there."
              }
            </p>
          </div>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: "18px",
            marginTop: "18px",
          }}
        >
          <div
            className="lift rv"
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: "600",
                color: "#b8540a",
              }}
            >
              {"01"}
            </span>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                fontWeight: "600",
              }}
            >
              {"Clear strategy"}
            </h3>
            <p style={{ margin: "0", color: "#55615b" }}>
              {
                "We get to know your situation, your structure and your timeline, then build a long term plan that fits."
              }
            </p>
          </div>
          <div
            className="lift rv"
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: "600",
                color: "#b8540a",
              }}
            >
              {"02"}
            </span>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                fontWeight: "600",
              }}
            >
              {"Buyer advocacy"}
            </h3>
            <p style={{ margin: "0", color: "#55615b" }}>
              {
                "We search, assess and negotiate on your behalf, on market and off market, acting only for you."
              }
            </p>
          </div>
          <div
            className="lift rv"
            style={{
              background: "#ffffff",
              borderRadius: "24px",
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: "600",
                color: "#b8540a",
              }}
            >
              {"03"}
            </span>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                fontWeight: "600",
              }}
            >
              {"End to end support"}
            </h3>
            <p style={{ margin: "0", color: "#55615b" }}>
              {
                "We coordinate with your broker and conveyancer, and manage it remotely if you live overseas."
              }
            </p>
          </div>
        </div>
      </section>
      <section
        id="process"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(56px, 8vw, 104px) clamp(16px, 4vw, 40px) 0",
        }}
      >
        <h2
          className="rv"
          style={{
            margin: "0 0 36px",
            fontFamily: "var(--font-display)",
            fontWeight: "600",
            fontSize: "clamp(28px, 3.6vw, 44px)",
            lineHeight: "1.1",
            letterSpacing: "-0.02em",
          }}
        >
          {"How buying with Sunblock works"}
        </h2>
        <ol
          style={{
            listStyle: "none",
            margin: "0",
            padding: "0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "18px",
          }}
        >
          <li
            className="rv"
            style={{
              borderTop: "2px solid #0f3d2e",
              padding: "22px 8px 8px 0",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "44px",
                fontWeight: "600",
                lineHeight: "1",
                color: "#de6410",
              }}
            >
              {"1"}
            </span>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "22px",
                fontWeight: "600",
              }}
            >
              {"Understand"}
            </h3>
            <p style={{ margin: "0", color: "#55615b", fontSize: "15px" }}>
              {
                "A free first conversation about your goals, your budget and where you are today."
              }
            </p>
          </li>
          <li
            className="rv"
            style={{
              borderTop: "2px solid #0f3d2e",
              padding: "22px 8px 8px 0",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "44px",
                fontWeight: "600",
                lineHeight: "1",
                color: "#de6410",
              }}
            >
              {"2"}
            </span>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "22px",
                fontWeight: "600",
              }}
            >
              {"Plan"}
            </h3>
            <p style={{ margin: "0", color: "#55615b", fontSize: "15px" }}>
              {"A strategy that matches your goals and your comfort level."}
            </p>
          </li>
          <li
            className="rv"
            style={{
              borderTop: "2px solid #0f3d2e",
              padding: "22px 8px 8px 0",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "44px",
                fontWeight: "600",
                lineHeight: "1",
                color: "#de6410",
              }}
            >
              {"3"}
            </span>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "22px",
                fontWeight: "600",
              }}
            >
              {"Buy"}
            </h3>
            <p style={{ margin: "0", color: "#55615b", fontSize: "15px" }}>
              {
                "We find properties that fit the strategy and check each one before you see it."
              }
            </p>
          </li>
          <li
            className="rv"
            style={{
              borderTop: "2px solid #0f3d2e",
              padding: "22px 8px 8px 0",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "44px",
                fontWeight: "600",
                lineHeight: "1",
                color: "#de6410",
              }}
            >
              {"4"}
            </span>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontSize: "22px",
                fontWeight: "600",
              }}
            >
              {"Secure"}
            </h3>
            <p style={{ margin: "0", color: "#55615b", fontSize: "15px" }}>
              {
                "We negotiate, lock in the deal and stay with you to the finish."
              }
            </p>
          </li>
        </ol>
      </section>
      <section
        id="seminars"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(56px, 8vw, 104px) clamp(16px, 4vw, 40px) 0",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "20px 60px",
            marginBottom: "18px",
          }}
        >
          <h2
            className="rv"
            style={{
              margin: "0",
              fontFamily: "var(--font-display)",
              fontWeight: "600",
              fontSize: "clamp(28px, 3.6vw, 44px)",
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
              maxWidth: "17ch",
            }}
          >
            {"In the room with migrant families across Australia"}
          </h2>
          <p style={{ margin: "0", color: "#55615b", maxWidth: "42ch" }}>
            {
              "Our free Migrant to Property Owner seminars have run in Melbourne and Adelaide, with guest experts in finance and conveyancing."
            }
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
          <div
            className="zoom rv"
            style={{
              flex: "2 1 440px",
              height: "clamp(260px, 32vw, 420px)",
              borderRadius: "24px",
            }}
          >
            <img
              src="/media/seminar-wide.jpg"
              alt="Kaushi presenting a first home buyer toolkit at a Sunblock Property seminar"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 40%",
              }}
              loading="lazy"
            />
          </div>
          <div
            className="zoom rv"
            style={{
              flex: "1 1 200px",
              height: "clamp(260px, 32vw, 420px)",
              borderRadius: "24px",
            }}
          >
            <img
              src="/media/seminar-tall.jpg"
              alt="Audience at a Migrant to Property Owner seminar"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 35%",
              }}
              loading="lazy"
            />
          </div>
          <div
            className="zoom rv"
            style={{
              flex: "1 1 200px",
              height: "clamp(260px, 32vw, 420px)",
              borderRadius: "24px",
            }}
          >
            <img
              src="/media/speaker-b.jpg"
              alt="Guest speaker presenting at a Sunblock Property seminar"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 30%",
              }}
              loading="lazy"
            />
          </div>
        </div>
        <div
          style={{
            background: "#f47b20",
            color: "#1b1206",
            borderRadius: "28px",
            padding: "clamp(28px, 5vw, 52px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "28px 48px",
          }}
        >
          <div
            style={{
              flex: "2 1 420px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span style={{ fontWeight: "700", fontSize: "14px" }}>
              {"Free, in person, seats limited"}
            </span>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontWeight: "600",
                fontSize: "clamp(30px, 4.4vw, 54px)",
                lineHeight: "1.05",
                letterSpacing: "-0.02em",
              }}
            >
              {"Migrant to Property Owner"}
            </h3>
            <p style={{ margin: "0", maxWidth: "52ch" }}>
              {
                "Two hours on how we rule suburbs in or out, how to spot early momentum, how to reduce risk and how to choose a property that holds its value."
              }
            </p>
          </div>
          <a
            className="btn"
            href="https://www.sunblockproperty.com.au/seminar"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              background: "#0f3d2e",
              color: "#ffffff",
              fontWeight: "700",
              textDecoration: "none",
              padding: "8px 8px 8px 24px",
              borderRadius: "999px",
              minHeight: "52px",
            }}
          >
            {"See the next seminar"}
            <span
              className="arr"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "#f47b20",
                display: "grid",
                placeItems: "center",
              }}
            >
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="#1b1206"
                strokeWidth="2"
              >
                <path d="M3 11 11 3M5 3h6v6" />
              </svg>
            </span>
          </a>
        </div>
      </section>
      <section
        id="reviews"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(56px, 8vw, 104px) clamp(16px, 4vw, 40px) 0",
        }}
      >
        <h2
          className="rv"
          style={{
            margin: "0 0 10px",
            fontFamily: "var(--font-display)",
            fontWeight: "600",
            fontSize: "clamp(28px, 3.6vw, 44px)",
            lineHeight: "1.1",
            letterSpacing: "-0.02em",
          }}
        >
          {"What our clients say"}
        </h2>
        <p style={{ margin: "0 0 32px", color: "#55615b", fontSize: "14px" }}>
          {
            "Review wording here is summarised. Replace with the exact reviews before launch."
          }
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "18px",
          }}
        >
          {reviews.map((r, i) => (
            <Fragment key={i}>
              <figure
                className="lift rv"
                style={{
                  margin: "0",
                  background: "#ffffff",
                  borderRadius: "24px",
                  padding: "26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  aria-label="5 out of 5 stars"
                  role="img"
                  style={{ color: "#f47b20", letterSpacing: "3px" }}
                >
                  {"★★★★★"}
                </div>
                <blockquote style={{ margin: "0", fontSize: "15.5px" }}>
                  {r.text}
                </blockquote>
                <figcaption style={{ marginTop: "auto", fontWeight: "700" }}>
                  {r.name}
                  <span
                    style={{
                      display: "block",
                      fontWeight: "400",
                      color: "#55615b",
                      fontSize: "14px",
                    }}
                  >
                    {r.place}
                  </span>
                </figcaption>
              </figure>
            </Fragment>
          ))}
        </div>
      </section>
      <section
        id="faq"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(56px, 8vw, 104px) clamp(16px, 4vw, 40px) 0",
          display: "flex",
          flexWrap: "wrap",
          gap: "28px 60px",
        }}
      >
        <h2
          className="rv"
          style={{
            margin: "0",
            flex: "1 1 260px",
            fontFamily: "var(--font-display)",
            fontWeight: "600",
            fontSize: "clamp(28px, 3.6vw, 44px)",
            lineHeight: "1.1",
            letterSpacing: "-0.02em",
            maxWidth: "12ch",
          }}
        >
          {"Questions buyers ask us first"}
        </h2>
        <div
          style={{
            flex: "2 1 480px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {faqs.map((f, i) => (
            <Fragment key={i}>
              <details
                style={{ borderTop: "1px solid #cfd5cf", padding: "4px 0" }}
              >
                <summary
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                    padding: "16px 0",
                    minHeight: "44px",
                  }}
                >
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-body)",
                      fontWeight: "600",
                      fontSize: "17px",
                      lineHeight: "1.4",
                    }}
                  >
                    {f.q}
                  </h3>
                  <span
                    className="pm"
                    aria-hidden="true"
                    style={{
                      flex: "none",
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      background: "#0f3d2e",
                      color: "#ffffff",
                      display: "grid",
                      placeItems: "center",
                      fontSize: "20px",
                      lineHeight: "1",
                    }}
                  >
                    {"+"}
                  </span>
                </summary>
                <p
                  style={{
                    margin: "0",
                    padding: "0 46px 18px 0",
                    color: "#55615b",
                  }}
                >
                  {f.a}
                </p>
              </details>
            </Fragment>
          ))}
        </div>
      </section>
      <section
        id="book"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(56px, 8vw, 104px) clamp(16px, 4vw, 40px)",
        }}
      >
        <div
          style={{
            background: "#0f3d2e",
            color: "#ffffff",
            borderRadius: "28px",
            overflow: "hidden",
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              flex: "1.4 1 380px",
              padding: "clamp(28px, 5vw, 64px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "center",
              gap: "18px",
            }}
          >
            <h2
              className="rv"
              style={{
                margin: "0",
                fontFamily: "var(--font-display)",
                fontWeight: "600",
                fontSize: "clamp(32px, 4.8vw, 60px)",
                lineHeight: "1.03",
                letterSpacing: "-0.025em",
                maxWidth: "13ch",
              }}
            >
              {"Stop waiting for the right time"}
            </h2>
            <p style={{ margin: "0", color: "#d5e3dc", maxWidth: "46ch" }}>
              {
                "The best time to buy was a few years ago. The second best time is now. Our first conversation is free, and you leave with clear, honest next steps."
              }
            </p>
            <a
              className="btn"
              href={BOOK_URL}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                background: "#f47b20",
                color: "#1b1206",
                fontWeight: "700",
                textDecoration: "none",
                padding: "8px 8px 8px 24px",
                borderRadius: "999px",
                minHeight: "52px",
                marginTop: "6px",
              }}
            >
              {"Book your free first call"}
              <span
                className="arr"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "#0f3d2e",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                >
                  <path d="M3 11 11 3M5 3h6v6" />
                </svg>
              </span>
            </a>
            <p style={{ margin: "0", fontSize: "14.5px", color: "#c4d6cd" }}>
              {
                "No pressure. No obligation. For buyers in Australia and overseas."
              }
            </p>
          </div>
          <div
            style={{
              flex: "1 1 300px",
              minHeight: "360px",
              position: "relative",
            }}
          >
            <img
              src="/media/kaushi-bw.jpg"
              alt="Kaushi smiling at a table, ready for a conversation"
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "60% 60%",
              }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
      <footer
        style={{
          borderTop: "1px solid #cfd5cf",
          padding: "32px clamp(16px, 4vw, 40px) 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            fontSize: "14px",
            color: "#55615b",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: "700",
                fontSize: "18px",
                color: "#0f3d2e",
              }}
            >
              {"Sunblock"}
              <span style={{ color: "#b8540a" }}>{"Property"}</span>
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              <a href="https://www.sunblockproperty.com.au/terms-and-conditions">
                {"Terms and conditions"}
              </a>
              <a href="https://www.sunblockproperty.com.au/privacy-policy">
                {"Privacy policy"}
              </a>
            </div>
          </div>
          <p style={{ margin: "0", maxWidth: "90ch" }}>
            {
              "Sunblock Property Group Pty Ltd. ABN 19 693 842 223. The information on this website is general in nature and is not financial or credit advice. © 2026 Sunblock Property."
            }
          </p>
        </div>
      </footer>
    </div>
  );
}
