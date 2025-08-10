<?php declare(strict_types=1);
namespace Core\Routes;

use Leaf\App;
use Modules\Controllers\UserController as Controller;

final class User
{
    private function __construct() {}
    private function __clone() {}

    public static function defineRoutes(App $app): void
    {
        $app->group(path: '/api/user', handler: function () use ($app): void {

            $app->post(pattern: '/create', handler: function (): void {
                Controller::store();
            });

            $app->post(pattern: '/delete', handler: function (): void {
                Controller::destroy();
            });
        });
    }
}
