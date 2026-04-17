import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

const PostDetail = () => {
    // 1번 회원 정보를 조회
    // 1번 회원 정보를 모두 화면에 출력하기
    const [post, setPost] = useState({})

    // 다이나믹 파라미터 useParams()
    // 쿼리스트링 useSearchParams()
    const {id} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        const getPostDetail = async () => {
            try {
                const response = await fetch(`http://localhost:10000/api/posts/${id}`)
                if(!response.ok) {
                    const {message} = await response.json()
                    alert(message)
                    // 예외에 따른 핸들링 코드
                }
                const {message, data} = await response.json()
                setPost(data)
            } catch (err) {
                console.log(err.message)
            }
        }

        getPostDetail()
    }, [])


    // 게시물 삭제
    const deletePost = async () => {
        await fetch(`http://localhost:10000/api/posts/${id}`, {
            method: "DELETE"
        })
        .then(async (res) => {
            if(!res.ok) {
                const error = await res.json()
                throw new Error(error?.message)
            }
            return await res.json()
        })
        .then((res) => {
            console.log(res)
        })
        .catch((err) => {
            console.error(err)
        })}
    return (
        <div>
            <p>아이디: {post?.id}</p>
            <p>제목: {post?.postTitle}</p>
            <p>내용: {post?.postContent}</p>
            <Link to={`/posts/post-modify/${id}`}>게시물 수정</Link>
            <button onClick={deletePost}>게시물 삭제</button>
            <button onClick={() => navigate('/posts/post-list')}>목록으로</button>
        </div>
    );
};

export default PostDetail;