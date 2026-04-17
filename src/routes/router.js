import React from 'react';
import {createBrowserRouter} from 'react-router-dom';
import MemberList from '../pages/member/MemberList';
import MemberInfo from '../pages/member/MemberInfo';
import MemberJoin from '../pages/member/MemberJoin';
import MemberLogin from '../pages/member/MemberLogin';
import MemberUpdate from '../pages/member/MemberUpdate';
import PostList from '../pages/post/PostList';
import PostDetail from '../pages/post/PostDetail';
import PostCreate from '../pages/post/PostCreate';
import PostModify from '../pages/post/PostModify';


const router = createBrowserRouter([
    {
        path: "/members/get-list",
        element: <MemberList />
    },
    {
        path: "/members/member-info/:id",
        element: <MemberInfo />
    },
    {
        path: "/members/member-join",
        element: <MemberJoin />
    },
    {
        path: "/members/member-login",
        element: <MemberLogin />
    },
    {
        path: "/members/member-update/:id",
        element: <MemberUpdate />
    },
    {
        path: "/posts/post-list",
        element: <PostList />
    },
    {
        path: "/posts/post-detail/:id",
        element: <PostDetail />
    },
    {
        path: "/posts/post-create",
        element: <PostCreate />
    },
    {
        path: "/posts/post-modify/:id",
        element: <PostModify />
    },
]);

export default router;