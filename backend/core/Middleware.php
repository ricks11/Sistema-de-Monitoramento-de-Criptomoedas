<?php

namespace Core;

use Services\AuthService;

class Middleware {
    public static function auth() {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';

        if (preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
            $token = $matches[1];
            $authService = new AuthService();
            $decoded = $authService->validateToken($token);

            if ($decoded) {
                return $decoded;
            }
        }

        Response::json(['error' => 'Unauthorized'], 401);
    }
}
