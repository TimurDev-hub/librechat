'use strict';

import getCookie from '@utils/getCookie';

export default async (Event) => {
    Event.preventDefault();

    if (!localStorage.getItem('authToken')) return false;

    const username = getCookie('username');
    const title = document.querySelector('[name="title"]').value.trim();
    const content = document.querySelector('[name="content"]').value.trim();

    if (!/^[a-z0-9._]{2,16}$/is.test(username)) {
        alert(
            'Невалидные данные для юзернейма\nИмя может содержать только буквы, цифры, а так же "." и "_"\nИмя должно быть от 2 до 16 символов'
        );
        return false;
    }

    if (!/^[a-z0-9._\w]{2,16}$/is.test(title)) {
        alert(
            'Невалидные данные для заголовка\nЗаголовок должен быть от 2 до 16 символов'
        );
        return false;
    }

    if (!/^[a-z0-9._\w]{16,128}$/i.test(content)) {
        alert(
            'Невалидные данные для текста поста\nТекст должен быть от 16 до 128 символов'
        );
        return false;
    }

    try {
        const request = await fetch('/api/post/create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json;charset=utf-8',
                Authorization: `${localStorage.getItem('authToken')}`
            },
            body: JSON.stringify({ title, content, username })
        });

        if (request.ok) {
            const response = await request.json();
            alert(response.message);
            window.location.href = '/posts';
            return true;
        } else {
            const response = await request.json();
            alert(
                `Oшибка: ${request.status} ${response.message}. Не удалось создать пост`
            );
            return false;
        }
    } catch (err) {
        console.log(err);
    }
};
