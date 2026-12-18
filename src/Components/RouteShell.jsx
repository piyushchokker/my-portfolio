import Header from "./Header";
import Footer from "./Footer";

function RouteShell({ eyebrow, title, description, children }) {
  return (
    <div className="min-h-screen bg-white text-[#333333] flex flex-col justify-between">
      <div>
        <Header />
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {(title || eyebrow) && (
            <div className="border-b border-gray-200 pb-6 mb-8">
              {eyebrow && (
                <p className="text-xs font-bold uppercase tracking-wider text-[#F15A23] mb-1">
                  {eyebrow}
                </p>
              )}
              {title && (
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#333333]">
                  {title}
                </h1>
              )}
              {description && (
                <p className="mt-2 text-base text-[#666666] max-w-3xl leading-relaxed">
                  {description}
                </p>
              )}
            </div>
          )}
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default RouteShell;
