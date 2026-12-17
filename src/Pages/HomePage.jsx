import { Link } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import StatusWidget from "../Components/StatusWidget";
import { posts } from "../data/portfolio.json";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#333333] flex flex-col justify-between">
      <div>
        <Header />

        {/* Main Content Layout with Currently Building & Reading Widget */}
        <main className="max-w-[1540px] mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-10 xl:gap-14 w-full">
            {/* Left: Blog / Work Stream (Far Left) */}
            <div className="flex-1 w-full max-w-4xl space-y-12">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="border-b border-gray-200 pb-10 last:border-b-0"
                >
                  <div className="flex flex-col sm:flex-row items-start gap-5">
                    {/* Date Badge (Anand Ranganathan Signature Box) */}
                    <div className="date_of_post shrink-0">
                      <span className="day_post">{post.day}</span>
                      <span className="month_post">{post.month}</span>
                    </div>

                    {/* Post Content */}
                    <div className="flex-1 min-w-0">
                      <header className="mb-3">
                        <h2 className="text-xl sm:text-2xl font-bold text-[#333333] hover:text-[#F15A23] transition-colors leading-snug">
                          <Link to={post.slug || "/"}>{post.title}</Link>
                        </h2>
                      </header>

                      {/* Featured Thumbnail */}
                      {post.image && (
                        <div className="my-4 overflow-hidden rounded border border-gray-200 bg-gray-50 max-h-[320px] flex items-center justify-center">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover max-h-[320px] transition-transform duration-300 hover:scale-[1.02]"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        </div>
                      )}

                      {/* Snapshot Callout Card (Signature Anand Ranganathan Feature) */}
                      {post.snapshot && (
                        <div className="snapshot-card">
                          <div className="snapshot-header">
                            <h5>Snapshot</h5>
                          </div>
                          <div className="snapshot-text">
                            <ul>
                              {post.snapshot.map((bullet, idx) => (
                                <li key={idx}>{bullet}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {/* Excerpt */}
                      <p className="text-[14.5px] text-[#4a4a4a] leading-relaxed mb-4">
                        {post.excerpt}
                      </p>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3 my-4">
                        {post.github && (
                          <a
                            href={post.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary-dark"
                          >
                            <FaGithub size={13} />
                            Source Code
                          </a>
                        )}
                        {post.live && (
                          <a
                            href={post.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-accent"
                          >
                            <FaExternalLinkAlt size={12} />
                            Live Demo
                          </a>
                        )}
                        <Link
                          to={post.slug || "/"}
                          className="text-xs font-bold text-[#F15A23] hover:text-[#FF5D2A] uppercase tracking-wider inline-flex items-center gap-1 ml-1"
                        >
                          {post.linkText || "Read more →"}
                        </Link>
                      </div>

                      {/* Entry Meta */}
                      <footer className="entry-meta">
                        <span>
                          By <strong className="text-[#444444]">{post.author}</strong>
                        </span>
                        <span>
                          Category: <span className="text-[#F15A23] font-medium">{post.categoryDisplay}</span>
                        </span>
                        {post.tags && (
                          <span className="hidden sm:inline-flex items-center gap-1.5 flex-wrap">
                            {post.tags.slice(0, 4).map((t) => (
                              <span
                                key={t}
                                className="bg-gray-100 text-[#555555] px-2 py-0.5 rounded text-[11px] font-mono"
                              >
                                {t}
                              </span>
                            ))}
                          </span>
                        )}
                      </footer>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right: Currently Building & Reading Status Widget */}
            <StatusWidget />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
