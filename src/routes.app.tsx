import { createBrowserRouter } from "react-router";
import { Home } from "./pages/home";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <Home/>,
        loader: () => Promise.resolve("Data loaded"), // Simulate loading data for the home route
        children: [
            {
                index: true,               
                element: <h1>Dashboard</h1>
            },
            {
                path: "profile",
                element: <h1>Profile</h1>
            }
        ]
    },
    {
        path: "/about",
        element: <h1>About</h1>
    },
    {
        path: "/contact",
        element: <h1>Contact</h1>
    }
])