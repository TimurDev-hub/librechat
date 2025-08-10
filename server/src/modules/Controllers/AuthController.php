<?php declare(strict_types=1);
namespace Modules\Controllers;

use Modules\Middleware\Controller;
use Modules\Models\UserModel as Model;
use Modules\Utils\{Token, UserTrait};

final class AuthController extends Controller
{
    use UserTrait;

    private function __construct() {}
    private function __clone() {}

    public static function store(): void
    {
        self::createBody(
            fields: self::FIELDS,
            callback: function ($data): bool {
                if (!self::verifyUser(username: $data['username'], password: $data['password'])) return false;

                $userid = Model::getUserId(username: $data['username']);
                $token = Token::generate(id: $userid, username: $data['username']);

                //self::setCookie(name: 'username', value: $data['username']);

                return (bool) response()->withHeader(name: 'Authorization', value: 'Bearer ' . $token);
            },
            noContent: true
        );
    }
}
