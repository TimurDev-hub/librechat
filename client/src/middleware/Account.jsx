'use strict';

import { Navigate } from 'react-router';

export default ({ children }) => {
    const isAuthenticated = localStorage.getItem('authToken') !== null;

    if (!isAuthenticated) {
        return <Navigate to='/' replace />;
    }

    return children;
};
