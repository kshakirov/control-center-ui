import {
    useMemo
} from 'react';

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import {
    ROUTES
} from "./route";

export default function Router() {
    const renderedRoutes = useMemo(
        () => ROUTES.map(route => <Route
            key={route.id}
            id={route.id}
            path={route.path}
            element={route.component} />),
        []);

    return <BrowserRouter>
        <Routes>{renderedRoutes}</Routes>
    </BrowserRouter>;
};