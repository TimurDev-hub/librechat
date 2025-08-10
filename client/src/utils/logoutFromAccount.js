'use strict';

import { useNavigate } from 'react-router';

export default () => {
    const navigate = useNavigate();

    return () => {
        document.cookie = 'username=;';
        localStorage.clear();
        navigate('/login');
    };
};
