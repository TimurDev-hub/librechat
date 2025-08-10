'use strict';

import { NavLink } from 'react-router';
import mobileMenuHandler from '@utils/mobileMenuHandler';
import logoutFromAccount from '@utils/logoutFromAccount';

export default () => {
    const isAuthenticated = localStorage.getItem('authToken') !== null;
    const logout = logoutFromAccount();

    return (
        <header className='flex justify-between items-center p-2 sm:p-4 bg-white/30 rounded-lg z-20'>
            <div className='inline-block'>
                <NavLink
                    to='/'
                    end
                    className='inline-block text-[1.7em] font-bold text-white'
                >
                    <span className='text-green-400'>&uarr;libre</span>chat.com
                </NavLink>
            </div>
            <nav className='hidden lg:inline-block'>
                <ul className='flex gap-x-6 text-white font-medium'>
                    <li>
                        <NavLink
                            to='/posts'
                            end
                            className='hover:text-yellow-300'
                        >
                            @ПОСТЫ
                        </NavLink>
                    </li>
                    <li>
                        {isAuthenticated ? (
                            <button
                                className='hover:text-yellow-300 cursor-pointer'
                                onClick={logout}
                            >
                                @ВЫЙТИ
                            </button>
                        ) : (
                            <NavLink
                                to='/login'
                                end
                                className='hover:text-yellow-300'
                            >
                                @ВОЙТИ
                            </NavLink>
                        )}
                    </li>
                    <li>
                        {isAuthenticated ? (
                            <NavLink
                                to='/account'
                                end
                                className='hover:text-yellow-300'
                            >
                                @АККАУНТ
                            </NavLink>
                        ) : (
                            <NavLink
                                to='/registration'
                                end
                                className='hover:text-yellow-300'
                            >
                                @РЕГИСТРАЦИЯ
                            </NavLink>
                        )}
                    </li>
                </ul>
            </nav>
            <nav
                id='mobile-menu'
                className='absolute lg:hidden p-4 sm:p-6 top-0 left-0 w-full h-full bg-indigo-950/95 -translate-y-full'
            >
                <ul className='flex flex-col gap-y-4 text-white font-semibold text-[1.7em]'>
                    <li className='block font-bold text-[1.6034em] mb-8 border-b-2 pb-2'>
                        <p className='text-green-400'>МЕНЮ</p>
                    </li>
                    <li>
                        <NavLink
                            to='/posts'
                            end
                            className='block sm:max-w-3/4 p-3 rounded-lg bg-gray-900 active:bg-gray-950 active:text-yellow-300'
                        >
                            @ПОСТЫ
                        </NavLink>
                    </li>
                    <li>
                        {isAuthenticated ? (
                            <button
                                className='block w-full text-start sm:max-w-3/4 p-3 rounded-lg bg-gray-900 active:bg-gray-950 active:text-yellow-300 cursor-pointer'
                                onClick={logout}
                            >
                                @ВЫЙТИ
                            </button>
                        ) : (
                            <NavLink
                                to='/login'
                                end
                                className='block sm:max-w-3/4 p-3 rounded-lg bg-gray-900 active:bg-gray-950 active:text-yellow-300'
                            >
                                @ВОЙТИ
                            </NavLink>
                        )}
                    </li>
                    <li>
                        {isAuthenticated ? (
                            <NavLink
                                to='/account'
                                end
                                className='block sm:max-w-3/4 p-3 rounded-lg bg-gray-900 active:bg-gray-950 active:text-yellow-300'
                            >
                                @АККАУНТ
                            </NavLink>
                        ) : (
                            <NavLink
                                to='/registration'
                                end
                                className='block sm:max-w-3/4 p-3 rounded-lg bg-gray-900 active:bg-gray-950 active:text-yellow-300'
                            >
                                @РЕГИСТРАЦИЯ
                            </NavLink>
                        )}
                    </li>
                </ul>
            </nav>
            <div
                id='burger-button'
                onClick={mobileMenuHandler}
                className='size-16 sm:size-18 flex lg:hidden flex-col p-2 justify-around bg-black rounded-lg cursor-pointer z-30'
            >
                <div id='fstLine' className='h-1/6 bg-white rounded-lg'></div>
                <div id='sndLine' className='h-1/6 bg-white rounded-lg'></div>
                <div id='trdLine' className='h-1/6 bg-white rounded-lg'></div>
            </div>
        </header>
    );
};
