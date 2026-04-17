import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

const MemberUpdate = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const {
        register, handleSubmit,
        formState: { isSubmitting, errors },
        reset
    } = useForm({ mode: "onChange" });

    useEffect(() => {
        const getMemberInfo = async () => {
            const response = await fetch(`http://localhost:10000/api/members/${id}`)
            if (!response.ok) {
                const { message } = await response.json()
                alert(message)
                return;
            }
            const { data } = await response.json()
            reset({
                memberEmail: data.memberEmail,
                memberName: data.memberName
            })
        }
        getMemberInfo()
    }, [id, reset])

    const update = handleSubmit(async (data) => {
        await fetch(`http://localhost:10000/api/members/${id}`, {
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
            navigate(`/members/member-info/${id}`)
        })
        .catch((err) => {
            alert(err.message)
        })
    })

    return (
        <div>
            회원정보 수정
            <form onSubmit={update}>
                <div>
                    <p>이메일</p>
                    <input
                        {...register("memberEmail", {
                            required: true,
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
                            }
                        })}
                    />
                    {errors?.memberEmail?.type === "required" && (
                        <p>이메일을 입력하세요</p>
                    )}
                    {errors?.memberEmail?.type === "pattern" && (
                        <p>이메일 양식에 맞게 입력해주세요.</p>
                    )}
                </div>
                <div>
                    <p>이름</p>
                    <input
                        {...register("memberName", { required: true })}
                    />
                    {errors?.memberName?.type === "required" && (
                        <p>이름을 입력하세요</p>
                    )}
                </div>
                <button disabled={isSubmitting}>수정완료</button>
            </form>
        </div>
    );
};

export default MemberUpdate;
