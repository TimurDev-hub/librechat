<?php declare(strict_types=1);
namespace Core\Config;

use Dotenv\Dotenv;
use Modules\Utils\Logger;

final class Database
{
    private function __construct() {}
    private function __clone() {}

    public static function connection(): void
    {
        try {
            if (!isset($_ENV['LOAD'])) {
                Dotenv::createImmutable(__DIR__ . '/../../..')->load();
            }

            db()->connect([
                'dbtype' => $_ENV['DB_TYPE'],
                'host' => $_ENV['DB_HOST'],
                'username' => $_ENV['DB_USER'],
                'password' => $_ENV['DB_PASS'],
                'dbname' => $_ENV['DB_NAME'],
                'port' => $_ENV['DB_PORT'],
            ]);

        } catch (\Throwable $exc) {
            Logger::write(exc: $exc);
        }
    }
}
