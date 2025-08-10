'use strict';

export default async (postid, username) => {
    if (!localStorage.getItem('authToken')) return false;

    try {
        const request = await fetch(`/api/post/delete/${postid}/${username}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json;charset=utf-8',
                Authorization: `${localStorage.getItem('authToken')}`
            }
        });

        if (!request.ok) {
            const response = await request.json();
            alert(
                `Oшибка: ${request.status} ${response.message}. Не удалось удалить пост`
            );
            return false;
        }

        window.location.href = '/posts';
        return true;
    } catch (err) {
        console.log(err);
    }
};
