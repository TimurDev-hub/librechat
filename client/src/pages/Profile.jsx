'use strict';

import Page from '@layouts/Page';
import FormHeader from '@components/FormHeader';
import deleteUser from '@utils/deleteUser';
import getCookie from '@utils/getCookie';
import { Default } from '@components/Inputs';
import { Delete } from '@components/Buttons';

export default () => {
    const username = getCookie('username');
    if (username === null) window.location.href = '/login';

    return (
        <Page>
            <div className='flex flex-col w-full sm:text-[1.2em] sm:w-4/6 lg:w-1/2 xl:w-1/3 gap-y-2 mx-auto'>
                <FormHeader title='ПРОФИЛЬ' />
                <form
                    onSubmit={deleteUser}
                    autoComplete='off'
                    className='flex flex-col items-center gap-y-4 p-2 md:p-4 bg-white/20 rounded-lg'
                >
                    <Default
                        name='username'
                        defaultValue={username}
                        type='text'
                        placeholder='USERNAME'
                        maxlg='16'
                    />
                    <Default
                        name='password'
                        defaultValue=''
                        type='password'
                        placeholder='PASSWORD'
                        maxlg='24'
                    />
                    <Delete value='&uarr;УДАЛИТЬ' />
                </form>
            </div>
        </Page>
    );
};
