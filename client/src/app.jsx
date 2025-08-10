'use strict';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';

import '@css/app.css';

import Home from '@pages/Home';
import Posts from '@pages/Posts';
import Registration from '@pages/Registration';
import Login from '@pages/Login';
import Profile from '@pages/Profile';

import Auth from '@middleware/Auth';
import Account from '@middleware/Account';

const router = createBrowserRouter([
    {
        path: '/',
        Component: Home
    },
    {
        path: '/posts',
        Component: Posts
    },
    {
        path: '/registration',
        element: (
            <Auth>
                <Registration />
            </Auth>
        )
    },
    {
        path: '/login',
        element: (
            <Auth>
                <Login />
            </Auth>
        )
    },
    {
        path: '/account',
        element: (
            <Account>
                <Profile />
            </Account>
        )
    }
]);

const root = document.getElementById('root');

ReactDOM.createRoot(root).render(<RouterProvider router={router} />);
