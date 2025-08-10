'use strict';

export const Area = (props) => {
    return (
        <input
            name={props.name}
            type={props.type}
            placeholder={props.placeholder}
            maxLength={props.maxlg}
            required
            className='bg-white text-black rounded-sm p-2 border-none outline-none focus:bg-gray-300 w-5/6'
        />
    );
};

export const Default = (props) => {
    return (
        <input
            name={props.name}
            defaultValue={props.defaultValue}
            type={props.type}
            placeholder={props.placeholder}
            maxLength={props.maxlg}
            required
            className='bg-white text-black rounded-sm p-2 border-none outline-none focus:bg-gray-300 w-5/6'
        />
    );
};
