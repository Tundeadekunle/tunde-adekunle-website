"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/data";
import { BlogCardCover } from "@/components/BlogCardCover";
import { StampOrderForm } from "@/components/StampOrderForm";

const CATEGORIES = ["All articles", "Guides", "Pricing", "Framer & Webflow", "Web apps", "Branding"];

export default function BlogPage() {
  const [activeCat, setActiveCat] = useState("All articles");

  const filtered =
    activeCat === "All articles"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === activeCat);

  return (
    <div style={{ paddingTop: 126 }}>
      <section className="wrap" style={{ marginBottom: 42 }}>
        <div className="plate" style={{ marginBottom: 20 }}>
          <b>BLOG</b>
          <span>{BLOG_POSTS.length} ARTICLES</span>
        </div>

        <h1 className="display-h1" style={{ marginBottom: 16 }}>
          Guides for founders
          <br />
          who <span className="accent-text">build online.</span>
        </h1>
        <p className="lede" style={{ marginBottom: 28 }}>
          Practical breakdowns on website pricing, choosing between Next.js and Framer, hiring freelancers, and designing pages that convert.
        </p>

        {/* Category Filter Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All articles"
                ? BLOG_POSTS.length
                : BLOG_POSTS.filter((p) => p.category === cat).length;
            const active = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: active ? "1px solid var(--violet)" : "1px solid rgba(20,20,20,0.08)",
                  background: active ? "var(--violet)" : "#ffffff",
                  color: active ? "#ffffff" : "var(--ink)",
                  fontSize: 13.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>{cat}</span>
                <span className="mono" style={{ fontSize: 11, opacity: active ? 0.85 : 0.55 }}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="wrap" style={{ marginBottom: 48 }}>
        <div className="grid-3">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              style={{
                background: "#ffffff",
                borderRadius: 24,
                padding: 14,
                border: "1px solid rgba(20,20,20,0.06)",
                boxShadow: "var(--sh-md)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div>
                <BlogCardCover post={post} />

                <div style={{ padding: "16px 8px 4px" }}>
                  <div
                    className="mono"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 10.5,
                      letterSpacing: "0.08em",
                      marginBottom: 10,
                    }}
                  >
                    <span style={{ color: "var(--violet)", fontWeight: 700 }}>
                      {post.category.toUpperCase()}
                    </span>
                    <span style={{ color: "var(--muted)" }}>{post.readTime}</span>
                  </div>

                  <h2 className="display-h3" style={{ fontSize: 20, lineHeight: 1.2, marginBottom: 10 }}>
                    {post.title}
                  </h2>

                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--ink-2)" }}>
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div
                className="mono"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 8px 4px",
                  borderTop: "1px solid rgba(20,20,20,0.06)",
                  fontSize: 11,
                  color: "var(--muted)",
                }}
              >
                <span>{post.date}</span>
                <span style={{ color: "var(--ink)", fontWeight: 700 }}>READ →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <StampOrderForm />
    </div>
  );
}
