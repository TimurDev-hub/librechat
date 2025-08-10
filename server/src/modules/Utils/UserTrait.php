<?php declare(strict_types=1);
namespace Modules\Utils;

use Leaf\Helpers\Password;
use Modules\Models\UserModel as Model;

trait UserTrait
{
    private const array FIELDS = [
        'username' => 'username|between:[2,16]',
        'password' => 'alphaDash|between:[8,24]'
    ];

    private static function verifyUser(string $username, string $password): bool
    {
        $hash = Model::findUserAndGetPassword(username: $username);
        return $hash && Password::bcryptVerify($password, $hash);
    }

    /*
        private static function setCookie(string $name, string $value): void
        {
            cookie()->set($name, $value, [
                'expire' => \time() + 3600,
                'path' => '/',
                'domain' => $_SERVER['HTTP_HOST'],
                'secure' => false,
                'httponly' => false,
                'samesite' => 'None'
            ]);
        }
    */
}
