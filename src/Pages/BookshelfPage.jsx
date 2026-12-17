import { useEffect } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import useBooksStore from "../store/zustand/useBooksStore";
import { FaAmazon, FaCheck, FaBook } from "react-icons/fa";

export default function BookshelfPage() {
  const books = useBooksStore((state) => state.books);
  const loadBooks = useBooksStore((state) => state.loadBooks);

  useEffect(() => {
    loadBooks().catch(() => {});
  }, [loadBooks]);

  return (
    <div className="min-h-screen bg-white text-[#333333] flex flex-col justify-between">
      <div>
        <Header />

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="border-b border-gray-200 pb-6 mb-10">
            <span className="text-xs font-bold text-[#F15A23] uppercase tracking-widest block mb-1">
              Literature, Philosophy & Mind
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#333333]">
              Bookshelf & Intellectual Influences
            </h1>
            <p className="text-[#666666] text-base mt-2 max-w-3xl leading-relaxed">
              A curated shelf of books on philosophy, human psychology, and intellectual clarity that inform how I think about systems, reasoning, and engineering.
            </p>
          </div>

          <div className="space-y-12">
            {books.map((book) => (
              <article
                key={book.id}
                className="border border-gray-200 rounded p-6 sm:p-8 bg-[#fcfcfc] shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 items-start">
                  {/* Left: Book Cover */}
                  <div className="text-center">
                    <div className="w-full max-w-[180px] mx-auto rounded overflow-hidden border border-gray-300 shadow bg-white p-2">
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-auto object-contain max-h-[260px] mx-auto"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>

                    {book.amazonLink && (
                      <a
                        href={book.amazonLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-accent mt-4 w-full justify-center"
                      >
                        <FaAmazon size={13} />
                        View on Amazon
                      </a>
                    )}
                  </div>

                  {/* Right: Book Details & Learnings */}
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs uppercase font-bold text-[#F15A23] tracking-wider">
                        {book.category}
                      </span>
                      <h2 className="text-2xl font-bold text-[#333333] mt-1">
                        {book.title}
                      </h2>
                      <p className="text-sm font-semibold text-[#666666]">
                        By {book.author}
                      </p>
                    </div>

                    <p className="text-[14.5px] text-[#4a4a4a] leading-relaxed">
                      {book.description}
                    </p>

                    {/* Snapshot / Key Learnings Box */}
                    <div className="snapshot-card">
                      <div className="snapshot-header">
                        <h5>Key Insights & Reflections</h5>
                      </div>
                      <div className="snapshot-text">
                        <ul>
                          {book.keyPoints.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-[#F15A23] mt-1">▸</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
