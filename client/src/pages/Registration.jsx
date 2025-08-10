'use strict';

import Page from '@layouts/Page';
import FormHeader from '@components/FormHeader';
import registrateNewUser from '@utils/registrateNewUser';
import { Area } from '@components/Inputs';
import { Submit } from '@components/Buttons';

export default () => {
    return (
        <Page>
            <div className='flex flex-col w-full sm:text-[1.2em] sm:w-4/6 lg:w-1/2 xl:w-1/3 gap-y-2 mx-auto'>
                <FormHeader title='РЕГИСТРАЦИЯ' />
                <form
                    onSubmit={registrateNewUser}
                    autoComplete='off'
                    className='flex flex-col items-center gap-y-4 p-2 md:p-4 bg-white/20 rounded-lg'
                >
                    <Area
                        name='username'
                        type='text'
                        placeholder='USERNAME'
                        maxlg='16'
                    />
                    <Area
                        name='password'
                        type='password'
                        placeholder='PASSWORD'
                        maxlg='24'
                    />
                    <Submit value='&darr;ОТПРАВИТЬ' />
                </form>
            </div>
        </Page>
    );
};
