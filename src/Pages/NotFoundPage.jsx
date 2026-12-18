import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="container-page py-20">
      <p className="text-[40px] font-bold text-line">404</p>
      <h1 className="text-[27px]">Page not found</h1>
      <p className="mt-2 text-body">The page you’re looking for doesn’t exist or has moved.</p>
      <Link to="/" className="btn-dark mt-6">
        Back to home
      </Link>
    </section>
  );
}
