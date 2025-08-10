'use strict';

import { useState } from 'react';
import PostUpdateForm from '@components/PostUpdateForm';

export default ({ post, isOwner, onDelete }) => {
    const [modalActive, setModalActive] = useState(false);

    return (
        <li className='flex w-full p-4 rounded-lg flex-col gap-y-2 bg-white/10 sm:text-[1.2em]'>
            <h2 className='text-[1.2em] max-w-[85vw] overflow-hidden font-medium block border-b border-white pb-2 text-blue-500'>
                {post.title}
            </h2>
            <p className='font-normal max-w-[85vw] overflow-hidden text-gray-200'>
                {post.content}
            </p>
            <div className='flex justify-between font-semibold text-[0.8em] mt-2'>
                <p>{post.time}</p>
                <p>{post.username}</p>
            </div>
            {isOwner(post.username) && (
                <div className='flex w-fit gap-x-2'>
                    <button
                        type='button'
                        onClick={() => onDelete(post.id, post.username)}
                        className='inline-block w-fit m-auto p-2 bg-red-500 active:bg-red-600 hover:bg-red-600 rounded-lg font-medium'
                    >
                        УДАЛИТЬ
                    </button>
                    <button
                        type='button'
                        onClick={() => setModalActive(true)}
                        className='inline-block w-fit m-auto p-2 bg-yellow-500 active:bg-yellow-600 hover:bg-yellow-600 rounded-lg font-medium'
                    >
                        ИЗМЕНИТЬ
                    </button>
                    {modalActive && (
                        <PostUpdateForm
                            setActive={setModalActive}
                            post={post}
                        />
                    )}
                </div>
            )}
        </li>
    );
};
