<?php declare(strict_types=1);
namespace Modules\Utils;

use Leaf\Http\Headers;
use Firebase\JWT\{JWT, Key};

final class Token
{
    private function __construct() {}
    private function __clone() {}

    public static function generate(int $id, string $username): string
    {
        $payload = [
            'iss' => $_SERVER['HTTP_HOST'],
            'aud' => $_SERVER['HTTP_HOST'],
            'iat' => \time(),
            'exp' => \time() + 3600,
            'id' => $id,
            'username' => $username
        ];

        return JWT::encode($payload, $_ENV['JWT_KEY'], 'HS256');
    }

    public static function verify(string $jwtProperty, string|int $userProperty): bool
    {
        try {
            $authHeader = Headers::get('Authorization');

            if (!$authHeader) return false;

            $token = \substr($authHeader, \strlen('Bearer '));
            $user = JWT::decode($token, new Key($_ENV['JWT_KEY'], 'HS256'));

            return $user->{$jwtProperty} === (string) $userProperty;

        } catch (\Throwable $exc) {
            Logger::write(exc: $exc);
            return false;
        }
    }
}
