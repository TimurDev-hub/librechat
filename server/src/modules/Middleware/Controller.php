<?php declare(strict_types=1);
namespace Modules\Middleware;

use Leaf\Http\Request;
use Modules\Utils\Logger;

abstract class Controller
{
    private function __construct() {}
    private function __clone() {}

    protected static function createBody(
        array $fields,
        callable $callback,
        bool $noContent = false,
        ?string $message = null,
        ?int $code = null
    ): void
    {
        try {
            $data = Request::validate($fields)
                ?: response()->exit(data: ['message' => 'Bad Request. Validation error'], code: 400);

            if (!$callback($data)) {
                response()->exit(data: ['message' => 'Bad Request. Fetch error'], code: 400);
            }

            if ($noContent === true) {
                response()->noContent();
            } else {
                response()->json(data: ['message' => $message], code: $code);
            }

        } catch (\Throwable $exc) {
            Logger::write(exc: $exc);
        }
    }
}
