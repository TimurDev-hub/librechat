<?php declare(strict_types=1);
namespace Core\Routes;

use Leaf\App;
use Modules\Controllers\AuthController as Controller;

final class Auth
{
    private function __construct() {}
    private function __clone() {}

    public static function defineRoutes(App $app): void
    {
        $app->post(pattern: '/api/login', handler: function (): void {
            Controller::store();
        });
    }
}
