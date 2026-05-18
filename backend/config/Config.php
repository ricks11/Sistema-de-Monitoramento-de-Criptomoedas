<?php

namespace Config;

class Config {
    private static bool $envLoaded = false;

    private static function loadEnv(): void {
        if (self::$envLoaded) {
            return;
        }
        self::$envLoaded = true;

        $envPath = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . '.env';
        if (!is_readable($envPath)) {
            return;
        }

        $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if ($lines === false) {
            return;
        }

        foreach ($lines as $line) {
            $trimmed = trim($line);
            if ($trimmed === '' || str_starts_with($trimmed, '#')) {
                continue;
            }

            $parts = explode('=', $trimmed, 2);
            if (count($parts) !== 2) {
                continue;
            }

            $key = trim($parts[0]);
            $value = trim($parts[1]);

            if ($value !== '' && (($value[0] === '"' && str_ends_with($value, '"')) || ($value[0] === "'" && str_ends_with($value, "'")))) {
                $value = substr($value, 1, -1);
            }

            if ($key === '') {
                continue;
            }

            if (getenv($key) === false) {
                putenv($key . '=' . $value);
                $_ENV[$key] = $value;
            }
        }
    }

    private static function env(string $key, string $default = ''): string {
        self::loadEnv();
        $value = getenv($key);
        if ($value === false || $value === '') {
            return $default;
        }
        return $value;
    }

    public static function dbHost(): string {
        return self::env('DB_HOST', 'localhost');
    }

    public static function dbName(): string {
        return self::env('DB_NAME', 'crypto_monitoring');
    }

    public static function dbUser(): string {
        return self::env('DB_USER', 'root');
    }

    public static function dbPass(): string {
        return self::env('DB_PASS', '');
    }

    public static function jwtSecret(): string {
        return self::env('JWT_SECRET', 'change_me');
    }

    public static function jwtExpiry(): int {
        return (int) self::env('JWT_EXPIRY', '3600');
    }

    public static function coingeckoApiBase(): string {
        return self::env('COINGECKO_API_BASE', 'https://api.coingecko.com/api/v3');
    }

    public static function coingeckoApiKey(): string {
        return self::env('COINGECKO_API_KEY', '');
    }

    public static function mailHost(): string {
        return self::env('MAIL_HOST', 'smtp.gmail.com');
    }

    public static function mailPort(): int {
        return (int) self::env('MAIL_PORT', '587');
    }

    public static function mailUser(): string {
        return self::env('MAIL_USER', '');
    }

    public static function mailPass(): string {
        return self::env('MAIL_PASS', '');
    }

    public static function mailFrom(): string {
        return self::env('MAIL_FROM', '');
    }

    public static function allowedOrigins(): array {
        $origins = self::env('ALLOWED_ORIGINS', 'http://localhost:4200');
        return array_map('trim', explode(',', $origins));
    }
}
