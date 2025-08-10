<?php declare(strict_types=1);
namespace Modules\Controllers;

use Leaf\Helpers\Password;
use Modules\Middleware\Controller;
use Modules\Models\UserModel as Model;
use Modules\Utils\{Token, UserTrait};

final class UserController extends Controller
{
    use UserTrait;

    private function __construct() {}
    private function __clone() {}

    public static function store(): void
    {
        self::createBody(
            fields: self::FIELDS,
            callback: function (array $data): bool {
                if (Model::findUserAndGetPassword(username: $data['username'])) return false;

                return Model::createUser(
                    username: $data['username'],
                    password: Password::bcrypt($data['password'])
                );
            },
            message: 'Аккаунт успешно создан!',
            code: 201
        );
    }

    public static function destroy(): void
    {
        self::createBody(
            fields: self::FIELDS,
            callback: function (array $data): bool {

                if (!self::verifyUser(username: $data['username'], password: $data['password'])) return false;
                elseif (!Token::verify(jwtProperty: 'username', userProperty: $data['username'])) return false;

                return Model::deleteUser(
                    username: $data['username']
                );
            },
            noContent: true
        );
    }
}
