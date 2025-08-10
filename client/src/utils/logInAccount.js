'use strict';

export default async (Event) => {
    Event.preventDefault();

    const username = document.querySelector('[name="username"]').value.trim();
    const password = document.querySelector('[name="password"]').value.trim();

    if (!/^[a-z0-9._]{2,16}$/is.test(username)) {
        alert(
            'Невалидные данные для юзернейма\nИмя может содержать только буквы, цифры, а так же "." и "_"\nИмя должно быть от 2 до 16 символов'
        );
        return false;
    }

    if (!/^[^()\[\]]{8,24}$/is.test(password)) {
        alert(
            'Невалидные данные для пароль\nПароль должно быть от 8 до 24 символов\nПароль не должен содержать скобки'
        );
        return false;
    }

    try {
        const request = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json;charset=utf-8'
            },
            body: JSON.stringify({ username, password })
        });

        if (request.ok) {
            const token = request.headers.get('Authorization');
            if (token) {
                localStorage.setItem('authToken', token);
                document.cookie = `username=${username};`;
                window.location.href = '/account';
                return true;
            } else {
                alert(`Oшибка: ${request.status} Не удалось войти в аккаунт`);
                return false;
            }
        } else {
            const response = await request.json();
            alert(
                `Oшибка: ${request.status} ${response.message}. Не удалось войти в аккаунт`
            );
            return false;
        }
    } catch (err) {
        console.log(err);
    }
};
