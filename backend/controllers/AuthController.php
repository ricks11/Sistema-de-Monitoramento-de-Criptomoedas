<?php

namespace Controllers;

use Core\BaseController;
use Services\AuthService;

class AuthController extends BaseController {
    private $authService;

    public function __construct() {
        $this->authService = new AuthService();
    }

    public function login() {
        $body = $this->getRequestBody();
        $email = $body['email'] ?? '';
        $password = $body['password'] ?? '';

        $token = $this->authService->login($email, $password);

        if ($token) {
            return $this->response(['token' => $token]);
        }

        return $this->response(['error' => 'Invalid credentials'], 401);
    }

    public function register() {
        $body = $this->getRequestBody();
        $username = $body['username'] ?? '';
        $email = $body['email'] ?? '';
        $password = $body['password'] ?? '';

        if (empty($username) || empty($email) || empty($password)) {
            return $this->response(['error' => 'Missing fields'], 400);
        }

        $success = $this->authService->register($username, $email, $password);

        if ($success) {
            return $this->response(['message' => 'User registered successfully'], 201);
        }

        return $this->response(['error' => 'Registration failed'], 500);
    }
}
