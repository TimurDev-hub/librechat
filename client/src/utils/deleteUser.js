'use strict';

export default async (Event) => {
    Event.preventDefault();

    if (!localStorage.getItem('authToken')) return false;

    const username = document.querySelector('[name="username"]').value.trim();
    const password = document.querySelector('[name="password"]').value.trim();

    if (!/^[a-zа-я0-9._]{2,16}$/is.test(username)) {
        alert(
            'Невалидные данные для юзернейма\nИмя может содержать только буквы, цифры, а так же "." и "_"\nИмя должно быть от 2 до 16 символов'
        );
        return false;
    }

    if (!/^[^()\[\]]{8,24}$/is.test(password)) {
        alert(
            'Невалидные данные для пароля\nПароль должно быть от 8 до 24 символов\nПароль не должен содержать скобки'
        );
        return false;
    }

    try {
        const request = await fetch('/api/user/delete', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json;charset=utf-8',
                Authorization: `${localStorage.getItem('authToken')}`
            },
            body: JSON.stringify({ username, password })
        });

        if (request.ok) {
            document.cookie = 'username=;';
            localStorage.clear();
            window.location.href = '/';
            return true;
        } else {
            const response = await request.json();
            alert(
                `Oшибка: ${request.status} ${response.message}. Не удалось удалить аккаунт`
            );
            return false;
        }
    } catch (err) {
        console.log(err);
    }
};
