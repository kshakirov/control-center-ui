import {
    createContext
} from 'react';

const UserContext = createContext({
    admin: false
});

export default UserContext;