import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS, SITE } from "@/lib/data";
import { BlogCardCover } from "@/components/BlogCardCover";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div style={{ paddingTop: 122 }}>
      <article className="wrap">
        <Link
          href="/blog"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 14,
            fontWeight: 700,
            color: "var(--ink-2)",
            marginBottom: 28,
          }}
        >
          <ArrowLeft size={15} /> All articles
        </Link>

        {/* Header */}
        <div style={{ maxWidth: 820, marginBottom: 34 }}>
          <div
            className="mono"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              fontSize: 11.5,
              letterSpacing: "0.08em",
              color: "var(--muted)",
              marginBottom: 16,
            }}
          >
            <span style={{ color: "var(--violet)", fontWeight: 700 }}>{post.category.toUpperCase()}</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <span>BY {SITE.fullName.toUpperCase()}</span>
          </div>

          <h1 className="display-h1" style={{ fontSize: "clamp(34px, 4.4vw, 56px)", marginBottom: 20 }}>
            {post.title}
          </h1>

          {/* Why Now Callout Pill */}
          <div
            style={{
              padding: "14px 18px",
              borderRadius: 16,
              background: "var(--violet-soft)",
              color: "var(--violet-deep)",
              fontSize: 14.5,
              fontWeight: 600,
              lineHeight: 1.5,
            }}
          >
            <strong className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", marginRight: 8 }}>
              WHY NOW ·
            </strong>
            {post.whyNow}
          </div>
        </div>

        {/* Cover */}
        <div style={{ maxWidth: 880, marginBottom: 48 }}>
          <BlogCardCover post={post} />
        </div>

        {/* Sticky TOC + Prose */}
        <div className="grid-article" style={{ marginBottom: 72 }}>
          <aside style={{ position: "sticky", top: 96 }}>
            <div
              style={{
                background: "#ffffff",
                borderRadius: 20,
                padding: 20,
                border: "1px solid rgba(20,20,20,0.07)",
                marginBottom: 16,
              }}
            >
              <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 12 }}>
                ON THIS PAGE
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10, fontSize: 13.5, fontWeight: 600 }}>
                {post.sections.map((sec) => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`} style={{ color: "var(--ink-2)" }}>
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                background: "#111114",
                color: "#ffffff",
                borderRadius: 20,
                padding: 20,
              }}
            >
              <div className="mono" style={{ fontSize: 10, color: "var(--lilac)", marginBottom: 8 }}>
                NEED A BUILD?
              </div>
              <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 8 }}>
                Work directly with {SITE.firstName}
              </div>
              <p style={{ margin: "0 0 14px", fontSize: 13, color: "#a8a3b8", lineHeight: 1.5 }}>
                Fixed quote within 24 hours. 30 days free support included.
              </p>
              <Link href="/contact" className="btn btn--sm" style={{ width: "100%" }}>
                Start a project <ArrowRight size={13} />
              </Link>
            </div>
          </aside>

          <div
            style={{
              background: "#ffffff",
              borderRadius: 28,
              padding: "clamp(26px, 4vw, 44px)",
              border: "1px solid rgba(20,20,20,0.07)",
              boxShadow: "var(--sh-sm)",
            }}
          >
            <div style={{ display: "grid", gap: 36 }}>
              {post.sections.map((sec) => (
                <section key={sec.id} id={sec.id}>
                  <h2 className="display-h3" style={{ fontSize: 26, marginBottom: 14 }}>
                    {sec.heading}
                  </h2>
                  <div style={{ display: "grid", gap: 14 }}>
                    {sec.paragraphs.map((p) => (
                      <p key={p} style={{ margin: 0, fontSize: 16.5, lineHeight: 1.75, color: "var(--ink-2)" }}>
                        {p}
                      </p>
                    ))}
                  </div>
                  {sec.bullets && (
                    <ul style={{ margin: "16px 0 0", paddingLeft: 20, display: "grid", gap: 8, fontSize: 15.5, color: "var(--ink)" }}>
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {post.table && (
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: 14.5,
                    }}
                  >
                    <thead>
                      <tr>
                        {post.table.headers.map((h) => (
                          <th
                            key={h}
                            className="mono"
                            style={{
                              textAlign: "left",
                              padding: "12px 14px",
                              borderBottom: "2px solid var(--ink)",
                              fontSize: 11,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {post.table.rows.map((row, idx) => (
                        <tr key={idx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              style={{
                                padding: "13px 14px",
                                borderBottom: "1px solid rgba(20,20,20,0.08)",
                                fontWeight: cIdx === 0 ? 700 : 400,
                                color: cIdx === 1 ? "var(--violet-deep)" : "var(--ink-2)",
                              }}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* More From the Blog */}
        <div>
          <h2 className="display-h3" style={{ marginBottom: 22 }}>
            More from the blog
          </h2>
          <div className="grid-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                style={{
                  background: "#ffffff",
                  borderRadius: 22,
                  padding: 14,
                  border: "1px solid rgba(20,20,20,0.07)",
                }}
              >
                <BlogCardCover post={item} />
                <div style={{ padding: "14px 6px 4px" }}>
                  <div className="mono" style={{ fontSize: 10.5, color: "var(--violet)", fontWeight: 700, marginBottom: 6 }}>
                    {item.category.toUpperCase()} · {item.readTime}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 17, lineHeight: 1.3 }}>{item.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
