import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Loading from "../Components/Loading";
import RouteShell from "../Components/RouteShell";
import { FaCalendarAlt, FaArrowLeft } from "react-icons/fa";

function extractFrontmatter(markdown) {
  if (markdown.startsWith("---")) {
    const end = markdown.indexOf("---", 3);
    if (end !== -1) {
      const fm = markdown.slice(3, end).trim();
      const lines = fm.split("\n");
      const data = {};
      lines.forEach((line) => {
        const [key, ...rest] = line.split(":");
        if (key && rest.length) data[key.trim()] = rest.join(":").trim();
      });
      return { frontmatter: data, content: markdown.slice(end + 3).trim() };
    }
  }
  return { frontmatter: {}, content: markdown };
}

function BlogDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState("");
  const [frontmatter, setFrontmatter] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`/blog/${slug}.md`)
      .then((res) => {
        if (!res.ok) throw new Error("Blog not found");
        return res.text();
      })
      .then((text) => {
        const parsed = extractFrontmatter(text);
        setFrontmatter(parsed.frontmatter);
        setContent(parsed.content);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <Loading />;

  const title = frontmatter.title || slug.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <RouteShell
      eyebrow="Article & Technical Notes"
      title={error ? "Article Not Found" : title}
      description={frontmatter.date ? `Published on ${frontmatter.date}` : "Developer notes and architecture walkthrough."}
    >
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F15A23] hover:text-[#FF5D2A]"
      >
        <FaArrowLeft size={11} />
        Back to Articles
      </button>

      {error ? (
        <div className="border border-red-200 bg-red-50 p-5 text-red-700 rounded">{error}</div>
      ) : (
        <article className="border border-gray-200 rounded p-6 sm:p-10 bg-white shadow-sm">
          {frontmatter.date && (
            <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#888888] pb-3 border-b border-gray-100">
              <FaCalendarAlt size={12} className="text-[#F15A23]" />
              Published: {frontmatter.date} · Author: Piyush Chokker
            </div>
          )}
          <div className="prose prose-zinc max-w-none text-[#333333] leading-relaxed">
            <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
          </div>
        </article>
      )}
    </RouteShell>
  );
}

export default BlogDetailsPage;
