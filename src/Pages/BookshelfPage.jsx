import { FiArrowUpRight } from "react-icons/fi";
import PageHeader from "../Components/ui/PageHeader";
import { books } from "../data/portfolio.json";

export default function BookshelfPage() {
  return (
    <>
      <PageHeader
        title="Bookshelf"
        description="Books on philosophy, psychology and literature that shape how I think about systems, reasoning and engineering."
      />
      <div className="container-page space-y-14">
        {books.map((book) => (
          <article key={book.id} className="flex gap-6 sm:gap-8">
            <img
              src={book.cover}
              alt={`Cover of ${book.title}`}
              loading="lazy"
              className="h-36 w-24 shrink-0 bg-[#f5f5f5] object-cover sm:h-44 sm:w-[7.5rem]"
              onError={(e) => {
                e.currentTarget.style.visibility = "hidden";
              }}
            />
            <div className="min-w-0">
              <h2 className="text-[17px] font-semibold">{book.title}</h2>
              <p className="meta">
                {book.author} · {book.category}
              </p>
              <p className="mt-3 text-[14.5px] text-body">{book.description}</p>
              <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[14px] text-body marker:text-line">
                {book.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {book.amazonLink && (
                <a
                  href={book.amazonLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-0.5 text-[13px] text-muted hover:text-ink"
                >
                  Amazon <FiArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
