import { lazy } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import SiteLayout from "./Components/layout/SiteLayout";
import HomePage from "./Pages/HomePage";

const AboutPage = lazy(() => import("./Pages/AboutPage"));
const ProjectsPage = lazy(() => import("./Pages/ProjectsPage"));
const BookshelfPage = lazy(() => import("./Pages/BookshelfPage"));
const NotFoundPage = lazy(() => import("./Pages/NotFoundPage"));

const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/projects", element: <ProjectsPage /> },
      { path: "/bookshelf", element: <BookshelfPage /> },
      // Old URLs: experience lives on the home page, contact details are in the header/footer.
      { path: "/experience", element: <Navigate to={{ pathname: "/", hash: "#experience" }} replace /> },
      { path: "/contact", element: <Navigate to="/" replace /> },
      { path: "*", element: <NotFoundPage /> }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
