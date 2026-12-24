"use client";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const PF = "Fraunces, Georgia, serif";
const IN = "DM Sans, system-ui, sans-serif";
const OR = "#FF8C00";
const CH = "#1A1209", MU = "#6B5B2E";

// Plain text of a heading, used to build stable anchor ids for in-page links.
function textOf(node) {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && node.props) return textOf(node.props.children);
  return "";
}
function headingId(children) {
  return textOf(children).toLowerCase().replace(/[^a-z0-9\u00c0-\u024f]+/g, "-").replace(/^-+|-+$/g, "");
}

export default function JournalBody({ text }) {
  return (
    <div className="jmodal-bodytext">
      {/* Tables with 4+ columns keep a min width and scroll sideways; smaller tables fit the screen. */}
      <style>{`.jbody-table:has(th:nth-child(4)){min-width:560px}`}</style>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => (
            <p style={{ fontFamily: IN, color: MU, lineHeight: 1.9, fontSize: "0.95rem", fontWeight: 300, marginBottom: "16px" }}>
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong style={{ fontWeight: 700, color: CH }}>{children}</strong>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              {...(/^https?:\/\//.test(href || "") ? { target: "_blank", rel: "noopener" } : {})}
              style={{ color: OR, fontWeight: 600, textDecoration: "underline" }}
            >
              {children}
            </a>
          ),
          h2: ({ children }) => (
            <h2 id={headingId(children)} style={{ scrollMarginTop: "96px", fontFamily: PF, fontSize: "1.35rem", fontWeight: 700, color: CH, margin: "26px 0 12px", lineHeight: 1.25 }}>
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 style={{ fontFamily: PF, fontSize: "1.1rem", fontWeight: 700, color: CH, margin: "20px 0 10px" }}>
              {children}
            </h3>
          ),
          ul: ({ children }) => (
            <ul style={{ paddingLeft: "20px", margin: "12px 0 16px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol style={{ listStyle: "decimal", paddingLeft: "22px", margin: "12px 0 16px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li style={{ fontFamily: IN, color: MU, lineHeight: 1.75, fontSize: "0.95rem", fontWeight: 300 }}>
              {children}
            </li>
          ),
                    table: ({ children }) => (
            <div style={{ overflowX: "auto", margin: "18px 0 22px", borderRadius: "12px", border: "1px solid #EADFC8" }}>
              <table className="jbody-table" style={{ width: "100%", borderCollapse: "collapse", fontFamily: IN, fontSize: "0.9rem" }}>
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th style={{ textAlign: "left", padding: "10px 14px", background: "#FFF4E2", color: CH, fontWeight: 700, borderBottom: "1px solid #EADFC8" }}>
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td style={{ padding: "10px 14px", color: MU, fontWeight: 300, lineHeight: 1.6, borderBottom: "1px solid #F1E8D6", verticalAlign: "top" }}>
              {children}
            </td>
          ),
          blockquote: ({ children }) => (
            <div className="jbody-callout" style={{ background: "#FFF4E2", borderLeft: `4px solid ${OR}`, borderRadius: "12px", padding: "16px 20px 2px", margin: "22px 0" }}>
              {children}
            </div>
          ),
          img: ({ src, alt }) => (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              style={{ display: "block", width: "auto", maxWidth: "100%", height: "auto", maxHeight: "520px", borderRadius: "14px", margin: "18px auto" }}
            />
          ),
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}