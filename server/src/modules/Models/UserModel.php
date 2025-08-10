<?php declare(strict_types=1);
namespace Modules\Models;

final class UserModel
{
    private function __construct() {}
    private function __clone() {}

    public static function createUser(string $username, string $password): bool
    {
        return (bool) db()
            ->insert('users')
            ->params(['username' => $username, 'password' => $password])
            ->unique('username')
            ->execute();
    }

    public static function findUserAndGetPassword(string $username): string|false
    {
        $query = db()
            ->select('users', 'password')
            ->where('username', $username)
            ->first();

        return \array_key_exists('password', $query ?: []) && isset($query['password'])
            ? $query['password']
            : false;
    }

    public static function getUserId(string $username): int|false
    {
        $query = db()
            ->select('users', 'id')
            ->where('username', $username)
            ->first();

        return \array_key_exists('id', $query ?: []) && isset($query['id'])
            ? $query['id']
            : false;
    }

    public static function deleteUser(string $username): bool
    {
        return (bool) db()
            ->delete('users')
            ->where('username', $username)
            ->execute();
    }
}
