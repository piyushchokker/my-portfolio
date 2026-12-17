import { lazy, Suspense, useEffect } from "react";
import { createBrowserRouter, RouterProvider, Outlet, useLocation } from "react-router-dom";
import Loading from "./Components/Loading";
import HomePage from "./Pages/HomePage";

const AboutPage = lazy(() => import("./Pages/AboutPage"));
const ProjectPage = lazy(() => import("./Components/ProjectPage"));
const Projects = lazy(() => import("./Components/Projects"));
const ExperiencePage = lazy(() => import("./Pages/ExperiencePage"));
const BookshelfPage = lazy(() => import("./Pages/BookshelfPage"));
const ContactPage = lazy(() => import("./Pages/ContactPage"));
const BlogPage = lazy(() => import("./Pages/BlogPage"));
const BlogDetailsPage = lazy(() => import("./Pages/BlogDetailsPage"));
const AdminPage = lazy(() => import("./Pages/AdminPage"));
const NotFoundPage = lazy(() => import("./Pages/NotFoundPage"));

const withSuspense = (element) => <Suspense fallback={<Loading />}>{element}</Suspense>;

function RouteLayout() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/contact") {
      document.body.setAttribute("data-page", "contact");
    } else {
      document.body.removeAttribute("data-page");
      // Close any open Cal modal popup when navigating away
      try {
        const modals = document.querySelectorAll("cal-modal-box");
        modals.forEach((m) => m.remove());
      } catch (e) {
        // ignore
      }
    }
  }, [location.pathname]);

  return <Outlet />;
}

const router = createBrowserRouter([
  {
    element: <RouteLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />
      },
      {
        path: "/about",
        element: withSuspense(<AboutPage />)
      },
      {
        path: "/projects",
        element: withSuspense(<Projects />)
      },
      {
        path: "/projects/:category",
        element: withSuspense(<ProjectPage />)
      },
      {
        path: "/experience",
        element: withSuspense(<ExperiencePage />)
      },
      {
        path: "/bookshelf",
        element: withSuspense(<BookshelfPage />)
      },
      {
        path: "/contact",
        element: withSuspense(<ContactPage />)
      },
      {
        path: "/admin",
        element: withSuspense(<AdminPage />)
      },
      {
        path: "/login",
        element: withSuspense(<AdminPage />)
      },
      {
        path: "/blog",
        element: withSuspense(<BlogPage />)
      },
      {
        path: "/blog/:slug",
        element: withSuspense(<BlogDetailsPage />)
      },
      {
        path: '*',
        element: withSuspense(<NotFoundPage />)
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
