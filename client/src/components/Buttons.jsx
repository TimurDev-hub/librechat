'use strict';

export const Submit = (props) => {
    return (
        <input
            type='submit'
            value={props.value}
            className='inline-block mx-auto w-fit py-2 px-4 mt-4 rounded-lg bg-green-400 text-[1.33em] font-bold text-white active:bg-green-600 hover:bg-green-600'
        />
    );
};

export const Delete = (props) => {
    return (
        <input
            type='submit'
            value={props.value}
            className='inline-block mx-auto w-fit py-2 px-4 mt-4 rounded-lg bg-red-400 text-[1.33em] font-bold text-black active:bg-red-600 hover:bg-red-600'
        />
    );
};
