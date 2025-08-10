'use strict';

import { NavLink } from 'react-router';
import Page from '@layouts/Page';

export default () => {
    return (
        <Page>
            <div className='flex mx-auto items-center gap-y-12 flex-col sm:w-5/6'>
                <p className='text-white text-justify sm:text-[1.2em]'>
                    <b className='text-[1.5em]'>
                        <span className='text-green-400'>[libre</span>chat]
                    </b>{' '}
                    - это форум, где можно общаться быстро и свободно, где любая
                    точка зрения имеет право на жизнь. Чтобы просто смотреть
                    посты нет нужды регистрироваться. При регистрации анон
                    указывает только имя и пароль, никакие другие данные на
                    сервер не передаются. Каких-либо правил пребывания нет.
                </p>
                <NavLink
                    to='/posts'
                    end
                    className='inline-block py-2 px-4 rounded-lg bg-green-400 text-[1.5em] font-bold text-white active:text-[1.75em] hover:text-[1.75em] active:bg-green-600 hover:bg-green-600'
                >
                    &darr;К ПОСТАМ
                </NavLink>
            </div>
        </Page>
    );
};
