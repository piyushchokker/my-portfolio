import { useNavigate } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#333333] flex flex-col justify-between">
      <div>
        <Header />
        <main className="max-w-2xl mx-auto px-4 py-20 text-center">
          <span className="text-4xl font-extrabold text-[#F15A23] block mb-2">404</span>
          <h1 className="text-3xl font-bold text-[#333333] mb-4">Page Not Found</h1>
          <p className="text-base text-[#666666] mb-8">
            The page you are looking for does not exist or has been moved.
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn-accent"
          >
            ← Return to Homepage
          </button>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default NotFoundPage;
