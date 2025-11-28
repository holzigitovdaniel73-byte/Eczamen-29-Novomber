import { createBrowserRouter } from "react-router-dom";
import Layout from "./Components/Layout/Layout";

import Home from "./pages/Home";
import About from "./pages/About";
import Alfavit from "./pages/Alfavit";
import LetterPage from "./pages/LetterPage";
import Lichny from "./pages/Lichny";


import Akcii from "./Components/Lekarstva/Akcii";
import Skidki from "./Components/Vitaminy/Skidki";
import Covid from "./Components/Krasota/Covid";
import Allergiya from "./Components/Gigiena/Allergiya";
import Kosmetika from "./Components/Linzy/Kosmetika";
import Kishechnik from "./Components/MatDetiya/Kishechnik";
import Molochnica from "./Components/Medtovary/Molochnica";
import Sustavy from "./Components/Zootovary/Sustavy";
import More from "./Components/Medtehnica/More";

import Spasibo from "./Components/Spasibo/Spasibo";  
import Corzina from "./pages/Corzina";
import Settings from "./Components/Settings/Settings";
import Notifications from "./Components/Notifications/Notifications";
import Support from "./Components/Support/Support";
import Catalog from "./Components/Catalog/Catalog";


const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/about",
                element: <About />
            },

            {
                path: "/alfavit",
                element: <Alfavit />
            },

            {
                path: "/letter/:symbol",
                element: <LetterPage
                />
            },
            {
                path: "/number/:num",
                element: <LetterPage />
            },

            {
                path: "/lichny",
                element: <Lichny />
            },
         

            {
                path: "/akcii",
                element: <Akcii />
            },
            {
                path: "/skidki",
                element: <Skidki />
            },
            {
                path: "/covid",
                element: <Covid />
            },
            {
                path: "/allergiya",
                element: <Allergiya />
            },
            {
                path: "/kosmetika",
                element: <Kosmetika />

            },
            {
                path: "/kishechnik",
                element: <Kishechnik />

            },
            {
                path: "/molochnica",
                element: <Molochnica />

            },
            {
                path: "/sustavy",
                element: <Sustavy />

            },
            {
                path: "/more",
                element: <More />

            },
            {
                path: "/spasibo",
                element: <Spasibo />
            },
            {
                path:"/corzina", 
                element:<Corzina/>
            },
            {
                path:"/settings",
                element:<Settings/>
            },
            {
                path:"/notifications",
                element:<Notifications/>
            },
            {
                path:"/support",
                element:<Support/>
            },
            {
                path:"/catalog",
                element:<Catalog/>
            }
        ]
    }
]);

export default myRouter;


