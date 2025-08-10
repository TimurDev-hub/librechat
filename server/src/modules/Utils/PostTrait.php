<?php declare(strict_types=1);
namespace Modules\Utils;

trait PostTrait
{
    private const array FIELDS = [
        'title' => 'alphaDash|between:[2,16]',
        'content' => 'alphaDash|between:[16,128]',
        'username' => 'username|between:[2,16]'
    ];
}
