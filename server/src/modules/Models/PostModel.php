<?php declare(strict_types=1);
namespace Modules\Models;

final class PostModel
{
    private function __construct() {}
    private function __clone() {}

    public static function createPost(string $title, string $content, string $username): bool
    {
        return (bool) db()
            ->insert('posts')
            ->params(['title' => $title, 'content' => $content, 'username' => $username])
            ->execute();
    }

    public static function showPosts(): array
    {
        return db()
            ->select('posts')
            ->orderBy('time', 'DESC')
            ->limit(24)
            ->all();
    }

    public static function updatePost(int $id, string $title, string $content): bool
    {
        return (bool) db()
            ->update('posts')
            ->params(['title' => $title, 'content' => $content])
            ->where('id', $id)
            ->execute();
    }

    public static function deletePost(int $id): bool
    {
        return (bool) db()
            ->delete('posts')
            ->where('id', $id)
            ->execute();
    }
}
