import React from 'react';
import {createBrowserRouter} from 'react-router-dom';
import MemberList from '../pages/member/MemberList';

const router = createBrowserRouter([
    {
        path: "/members/get-members",
        element: <MemberList />
    },
]);

export default router;