'use strict';

import getCookie from '@utils/getCookie';

export default (postUsername) => {
    try {
        const authToken = localStorage.getItem('authToken');
        if (!authToken) return false;

        const currentUsername = getCookie('username');
        if (!currentUsername) return false;

        return currentUsername === postUsername;
    } catch (err) {
        console.log(err);
        return false;
    }
};
