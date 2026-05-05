import { createBrowserRouter } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import AboutContacts from "./pages/AboutContacts";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/catalog",
        element: <Catalog />
    },
    {
        path: "/about-contacts",
        element: <AboutContacts />
    }
])