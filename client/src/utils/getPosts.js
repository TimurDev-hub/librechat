'use strict';

export default async () => {
    try {
        const request = await fetch('/api/post/all', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json;charset=utf-8'
            }
        });

        if (request.ok) {
            const respose = await request.json();
            return Object.keys(respose.posts).length === 0
                ? null
                : respose.posts;
        } else {
            alert(`Ошибка: ${request.status} Не удалось загрузить посты`);
            return false;
        }
    } catch (err) {
        console.log(err);
    }
};
