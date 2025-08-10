'use strict';

import { useState, useEffect } from 'react';
import Page from '@layouts/Page';
import Post from '@layouts/Post';
import PostCreateForm from '@components/PostCreateForm';
import getPosts from '@utils/getPosts';
import checkIfUserIsPostOwner from '@utils/checkIfUserIsPostOwner';
import deletePost from '@utils/deletePost';

export default () => {
    const [modalActive, setModalActive] = useState(false);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const fetchedPosts = await getPosts();
                setPosts(fetchedPosts || []);
            } catch (error) {
                setPosts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return (
            <Page>
                <div className='flex justify-center mx-auto sm:w-5/6 lg:w-4/6'>
                    <p className='text-white font-bold text-[1.5em]'>
                        Loading posts...
                    </p>
                </div>
            </Page>
        );
    }

    return (
        <Page>
            <div className='mx-auto w-full relative sm:w-5/6 lg:w-4/6'>
                <ul className='flex w-full flex-col gap-y-4'>
                    {posts ? (
                        posts.map((post) => (
                            <Post
                                key={post.id}
                                post={post}
                                isOwner={checkIfUserIsPostOwner}
                                onDelete={deletePost}
                            />
                        ))
                    ) : (
                        <p className='text-white font-bold text-[1.5em] mx-auto'>
                            No posts found
                        </p>
                    )}
                </ul>
                {localStorage.getItem('authToken') && (
                    <>
                        <div
                            onClick={() => {
                                setModalActive(true);
                            }}
                            className='size-16 sm:size-18 flex fixed bottom-1/10 lg:bottom-1/7 right-1/10 flex-col p-2 justify-around bg-green-400 rounded-lg cursor-pointer z-10'
                        >
                            <div className='h-1/6 bg-white rounded-lg rotate-33'></div>
                            <div className='h-1/6 bg-white rounded-lg -rotate-33'></div>
                        </div>
                        {modalActive && (
                            <PostCreateForm setActive={setModalActive} />
                        )}
                    </>
                )}
            </div>
        </Page>
    );
};
