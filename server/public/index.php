<?php declare(strict_types=1);

require_once __DIR__ . '/../vendor/autoload.php';

use Leaf\App;
use Core\Config\Database;
use Core\Routes\{Auth, Post, User};

final class Core
{
    private static ?App $app = null;

    private function __construct() {}
    private function __clone() {}

    public static function boot(): void
    {
        self::$app ??= new App();

        self::$app->cors();

        self::$app->get(pattern: '/(\w+)?', handler: function (): void {
            response()->page(__DIR__ . '/dist/index.html');
        });

        Database::connection();

        Auth::defineRoutes(app: self::$app);
        Post::defineRoutes(app: self::$app);
        User::defineRoutes(app: self::$app);

        self::$app->run();
    }
}

Core::boot();
