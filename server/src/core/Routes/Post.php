<?php declare(strict_types=1);
namespace Core\Routes;

use Leaf\App;
use Modules\Controllers\PostController as Controller;

final class Post
{
    private function __construct() {}
    private function __clone() {}

    public static function defineRoutes(App $app): void
    {
        $app->group(path: '/api/post', handler: function () use ($app): void {

            $app->get(pattern: '/all', handler: function (): void {
                Controller::index();
            });

            $app->post(pattern: '/create', handler: function (): void {
                Controller::store();
            });

            $app->put(pattern: '/update/(\d+)', handler: function ($postid): void {
                Controller::update(postid: (int) $postid);
            });

            $app->delete(pattern: '/delete/(\d+)/(\w{2,16})', handler: function ($postid, $username): void {
                Controller::destroy(postid: (int) $postid, username: (string) $username);
            });
        });
    }
}
