'use strict';

import updatePost from '@utils/updatePost';
import { Submit } from '@components/Buttons';

export default ({ setActive, post }) => {
    return (
        <div className='absolute flex flex-col items-center top-0 left-1/2 transform -translate-x-1/2 z-10 p-2 sm:px-8 gap-y-2 rounded-lg bg-gray-600/95'>
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    updatePost(post.id, post.username);
                }}
                className='flex flex-col items-center gap-y-2'
                autoComplete='off'
            >
                <input
                    name='title'
                    type='text'
                    defaultValue={post.title}
                    placeholder='TITLE'
                    maxLength='16'
                    required
                    className='bg-white text-black rounded-sm p-2 border-none outline-none focus:bg-gray-300'
                />
                <textarea
                    name='content'
                    className='w-full bg-white text-black rounded-sm p-2 border-none outline-none focus:bg-gray-300'
                    placeholder='CONTENT'
                    maxLength={128}
                    required
                    rows={6}
                >
                    {post.content}
                </textarea>
                <Submit value='&darr;ОТПРАВИТЬ' />
            </form>
            <button
                onClick={() => {
                    setActive(false);
                }}
                className='text-white text-[0.8em] font-medium bg-red-500/50 rounded-sm p-2 cursor-pointer active:bg-red-700/50'
            >
                ЗАКРЫТЬ
            </button>
        </div>
    );
};
