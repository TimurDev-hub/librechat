'use strict';

export default () => {
    return (
        <footer className='flex justify-center lg:justify-between items-center text-white font-semibold p-4 bg-white/30 rounded-lg'>
            <div className='hidden lg:flex items-center gap-x-2 md:gap-x-4'>
                <p className='inline-block text-[1.25em]'>КОНТАКТЫ: </p>
                <a
                    href='https://web.telegram.org'
                    className='inline-block bg-[url(../assets/icons/telegram.svg)] size-10 sm:size-12 bg-cover bg-no-repeat'
                ></a>
                <a
                    href='https://x.com/home'
                    className='inline-block bg-[url(../assets/icons/twitter.svg)] size-10 sm:size-12 bg-cover bg-no-repeat'
                ></a>
                <a
                    href='https://www.facebook.com'
                    className='inline-block bg-[url(../assets/icons/facebook.svg)] size-10 sm:size-12 bg-cover bg-no-repeat'
                ></a>
            </div>
            <a
                href='mailto:librechat.mail@gmail.com'
                className='inline-block sm:text-[1.25em]'
            >
                <span className='text-green-400'>libre</span>chat.mail@gmail.com
            </a>
        </footer>
    );
};
