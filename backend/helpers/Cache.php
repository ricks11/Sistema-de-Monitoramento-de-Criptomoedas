<?php

namespace Helpers;

class Cache {
    private static string $cacheDir = __DIR__ . '/../../storage/cache/';

    public static function get(string $key) {
        $file = self::$cacheDir . md5($key) . '.json';
        if (file_exists($file)) {
            $data = json_decode(file_get_contents($file), true);
            if ($data['expires_at'] > time()) {
                return $data['content'];
            }
            unlink($file);
        }
        return null;
    }

    public static function set(string $key, $content, int $ttl = 300): void {
        if (!is_dir(self::$cacheDir)) {
            mkdir(self::$cacheDir, 0777, true);
        }
        $file = self::$cacheDir . md5($key) . '.json';
        $data = [
            'expires_at' => time() + $ttl,
            'content' => $content
        ];
        file_put_contents($file, json_encode($data));
    }
}
