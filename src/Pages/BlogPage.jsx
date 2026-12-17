import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loading from "../Components/Loading";
import RouteShell from "../Components/RouteShell";
import { FaBookOpen, FaCalendarAlt } from "react-icons/fa";

function BlogPage() {
  const [blogs, setBlogs] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("/blog/blog.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load blogs");
        return res.json();
      })
      .then((data) => {
        setBlogs(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loading />;

  return (
    <RouteShell
      eyebrow="Technical Writing & Articles"
      title="Articles & Notes"
      description="Reflections on building, deploying, and learning AI and full-stack software systems."
    >
      {error ? (
        <div className="border border-red-200 bg-red-50 p-5 text-red-700 rounded">{error}</div>
      ) : Object.keys(blogs).length === 0 ? (
        <div className="border border-gray-200 bg-gray-50 p-8 text-center text-gray-500 rounded">No articles published yet.</div>
      ) : (
        <div className="space-y-8">
          {Object.entries(blogs).map(([category, blogArr]) => (
            <section key={category} className="border border-gray-200 rounded overflow-hidden bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-200 bg-[#f8f9fa] px-5 py-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#F15A23]">{category}</h2>
                <span className="text-xs text-[#777777]">
                  {blogArr.length} article{blogArr.length > 1 ? "s" : ""}
                </span>
              </div>
              <div className="divide-y divide-gray-100">
                {blogArr.map((blog) => (
                  <Link
                    key={blog.link}
                    to={blog.link}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-5 hover:bg-gray-50 transition-colors gap-3 group"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-[#333333] group-hover:text-[#F15A23] transition-colors">
                        {blog.title}
                      </h3>
                      {blog.date && (
                        <span className="flex items-center gap-1.5 text-xs text-[#888888] mt-1">
                          <FaCalendarAlt size={11} className="text-[#F15A23]" />
                          {blog.date}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F15A23] group-hover:text-[#FF5D2A] self-start sm:self-center">
                      Read Article →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </RouteShell>
  );
}

export default BlogPage;
