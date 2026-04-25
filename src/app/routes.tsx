import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { BlogPage } from "./pages/BlogPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
]);
