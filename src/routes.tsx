import { createBrowserRouter } from "react-router-dom";

import HomePage from "@/pages/Home";
import ContactPage from "@/pages/Contact";
import RootLayout from "./pages/RootLayout";
import ErrorPage from "./pages/Error";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "contact", element: <ContactPage /> },
    ],
  },
]);
