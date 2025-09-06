import { useLocation } from "react-router-dom";
import { Header } from "../Header/Header";
import { Menu } from "../Menu/Menu";
import { Routing } from "../Routing/Routing";
import { Page404 } from "../Page404/Page404";
import "./Layout.css";

export function Layout(): JSX.Element {
    const location = useLocation();

    // Check if current path should show 404
    const validPaths = [
        "/",
        "/home",
        "/vacations",
        "/about",
        "/login",
        "/register",
        "/add-vacation",
        "/vacation-analytics",
    ];

    const isDynamicPath =
        location.pathname.startsWith("/edit-vacation/") ||
        location.pathname.startsWith("/vacation-details/");

    const is404 = !validPaths.includes(location.pathname) && !isDynamicPath;

    // If it's a 404, render the 404 page outside the layout
    if (is404) {
        return <Page404 />;
    }

    return (
        <div className="Layout">
            <header>
                <Header />
            </header>
            <aside>
                <Menu />
            </aside>
            <main>
                <Routing />
            </main>
        </div>
    );
}
