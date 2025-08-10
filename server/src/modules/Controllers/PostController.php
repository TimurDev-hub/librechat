<?php declare(strict_types=1);
namespace Modules\Controllers;

use Modules\Middleware\Controller;
use Modules\Models\PostModel as Model;
use Modules\Utils\{Logger, PostTrait, Token};

final class PostController extends Controller
{
    use PostTrait;

    private function __construct() {}
    private function __clone() {}

    public static function index(): void
    {
        try {
            response()->json(code: 200, data: [
                'posts' => Model::showPosts()
            ]);

        } catch (\Throwable $exc) {
            Logger::write(exc: $exc);
        }
    }

    public static function store(): void
    {
        self::createBody(
            fields: self::FIELDS,
            callback: function (array $data): bool {
                if (!Token::verify(jwtProperty: 'username', userProperty: $data['username'])) return false;

                return Model::createPost(
                    title: $data['title'],
                    content: $data['content'],
                    username: $data['username']
                );
            },
            message: 'Пост успешно создан!',
            code: 201
        );
    }

    public static function update(int $postid): void
    {
        self::createBody(
            fields: self::FIELDS,
            callback: function (array $data) use ($postid): bool {
                if (!Token::verify(jwtProperty: 'username', userProperty: $data['username'])) return false;

                return Model::updatePost(
                    id: $postid,
                    title: $data['title'],
                    content: $data['content']
                );
            },
            message: 'Пост успешно обновлён!',
            code: 200
        );
    }

    public static function destroy(int $postid, string $username): void
    {
        try {
            if (!Token::verify(jwtProperty: 'username', userProperty: $username)) {
                response()->exit(data: ['message' => 'Authorization error'], code: 401);
            }

            if (Model::deletePost(id: $postid)) response()->noContent();
            else response()->exit(data: ['message' => 'Bad Request. Fetch error'], code: 400);

        } catch (\Throwable $exc) {
            Logger::write(exc: $exc);
        }
    }
}
