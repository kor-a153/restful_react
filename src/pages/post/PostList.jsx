import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// fetch로 회원 목록 api에 요청 후
// 회원의 이메일을 모두 화면에 출력하기

const PostList = () => {

    const [postList, setPostList] = useState([])

    useEffect(() => {
        const getPostList = async () => {
            const response = await fetch("http://localhost:10000/api/posts")
            const postList = await response.json()
            const {message, data} = postList;
            console.log(data)
            setPostList(data)
        }

        getPostList()
    }, [])

    const postTitles = postList.map(({id, postTitle}, i) => (
        <li key={i}><Link to={`/posts/post-detail/${id}`}>{postTitle}</Link></li>
    ))

    return (
        <div>
            게시물 목록
            <ul>
                {postTitles}
            </ul>
        </div>
    );
};

export default PostList;