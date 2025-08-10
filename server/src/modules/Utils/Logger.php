<?php declare(strict_types=1);
namespace Modules\Utils;

final class Logger
{
    private function __construct() {}
    private function __clone() {}

    private static function getPrefix(): string
    {
        return \date('c') . ' SERVER ERR:' . \PHP_EOL;
    }

    private static function getMessage(\Throwable $exc): string
    {
        return
            'File => ' . $exc->getFile() . \PHP_EOL .
            'Line => ' . $exc->getLine() . \PHP_EOL .
            'Info => ' . $exc->getMessage() . \PHP_EOL;
    }

    public static function write(\Throwable $exc): void
    {
        $message = self::getPrefix() . self::getMessage($exc) . \PHP_EOL;
        \error_log($message);
    }
}
