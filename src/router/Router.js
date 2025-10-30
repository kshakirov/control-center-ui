import {
    useEffect,
    useMemo,
    useState
} from 'react';

import {
    Route,
    Routes,
    useLocation
} from "react-router-dom";

import axios from "axios";

import DocumentContext from '../context/DocumentContext';
import UserContext from '../context/UserContext';

import createDocumentContext from '../context/impl/createDocumentContext';
import createUserContext from '../context/impl/createUserContext';

import {
    ROUTES
} from "./route";

const SPECIAL_PATH_NAMES = ROUTES
    .filter(route => !!route.special)
    .map(route => route.path);

export default function Router() {
    const renderedRoutes = useMemo(() => ROUTES.map(route => <Route
        key={route.id}
        id={route.id}
        path={route.path}
        element={route.component}/>), []);

    const {
        pathname
    } = useLocation();

    const isSpecialPage = useMemo(() => SPECIAL_PATH_NAMES.includes(pathname), [pathname]);

    const [authCheckInProgress, setAuthCheckInProgress] = useState(!isSpecialPage);
    const [authenticated, setAuthenticated] = useState(isSpecialPage || false);
    const [documentContext, setDocumentContext] = useState(undefined);
    const [userContext, setUserContext] = useState(undefined);

    useEffect(() => {
        if (isSpecialPage) {
            return;
        }

        axios.get('/auth/check')
            .then(({
                data
            }) => {
                setDocumentContext(createDocumentContext(data.env));
                setUserContext(createUserContext(data.user));
                setAuthenticated(true);
            })
            .catch(() => {
                console.log('Not authenticated')
                setAuthenticated(false);
            }) //the redirect to login page is handled by the axios config
            .finally(() => setAuthCheckInProgress(false));
    }, [isSpecialPage]);

    if (authCheckInProgress) {
        return <div>Checking if authorized...</div>;
    }

    if (!authenticated && !isSpecialPage) {
        return <div>Redirecting to login page...</div>;
    }

    return <DocumentContext.Provider value={documentContext}>
        <UserContext.Provider value={userContext}>
            <Routes>{renderedRoutes}</Routes>
        </UserContext.Provider>
    </DocumentContext.Provider>;
};