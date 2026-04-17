import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

const PostModify = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const {
        register, handleSubmit,
        formState: { isSubmitting, errors },
        reset
    } = useForm({ mode: "onChange" });

    useEffect(() => {
        const getPostDetail = async () => {
            const response = await fetch(`http://localhost:10000/api/posts/${id}`)
            if (!response.ok) {
                const { message } = await response.json()
                alert(message)
                return;
            }
            const { data } = await response.json()
            reset({
                postTitle: data.postTitle,
                postContent: data.postContent
            })
        }
        getPostDetail()
    }, [id, reset])

    const update = handleSubmit(async (data) => {
        await fetch(`http://localhost:10000/api/posts/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(async (res) => {
            if (!res.ok) {
                const error = await res.json()
                throw new Error(error?.message)
            }
            return res.json()
        })
        .then((res) => {
            const { message } = res
            alert(message)
            navigate(`/posts/post-detail/${id}`)
        })
        .catch((err) => {
            alert(err.message)
        })
    })

    return (
        <div>
            게시물 수정
            <form onSubmit={update}>
                <div>
                    <p>제목</p>
                    <input
                        {...register("postTitle", {
                            required: true
                        })}
                    />
                    {errors?.postTitle?.type === "required" && (
                        <p>제목을 입력하세요</p>
                    )}
                    {errors?.postContent?.type === "required" && (
                        <p>내용을 입력하세요</p>
                    )}
                </div>
                <div>
                    <p>내용</p>
                    <textarea
                        {...register("postContent", { required: true })}
                    />
                    {errors?.postContent?.type === "required" && (
                        <p>내용을 입력하세요</p>
                    )}
                </div>
                <button disabled={isSubmitting}>수정완료</button>
            </form>
        </div>
    );
};

export default PostModify;
