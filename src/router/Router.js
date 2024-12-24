import {useEffect, useMemo, useState} from 'react';

import {Route, Routes, useLocation} from "react-router-dom";

import axios from "axios";

import {
    ROUTES
} from "./route";

export default function Router() {
    const renderedRoutes = useMemo(
        () => ROUTES.map(route => <Route
            key={route.id}
            id={route.id}
            path={route.path}
            element={route.component}/>),
        []);

    const {pathname} = useLocation();
    const isLoginPage = pathname === '/login';

    const [authCheckInProgress, setAuthCheckInProgress] = useState(!isLoginPage);
    const [authenticated, setAuthenticated] = useState(isLoginPage || false);

    useEffect(() => {
        if (isLoginPage) {
            return;
        }
        axios.get('/auth/check')
            .then(() => setAuthenticated(true))
            .catch(() => {
                console.log('Not authenticated')
                setAuthenticated(false);
            }) //the redirect to login page is handled by the axios config
            .finally(() => setAuthCheckInProgress(false));
    }, [isLoginPage]);

    if (authCheckInProgress) {
        return <div>Checking if authorized...</div>;
    }

    if (!authenticated && !isLoginPage) {
        return <div>Redirecting to login page...</div>;
    }

    return <Routes>{renderedRoutes}</Routes>
};