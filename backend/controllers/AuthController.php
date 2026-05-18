<?php

namespace Controllers;

use Core\BaseController;
use Services\AuthService;
use Helpers\Validator;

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
        
        $errors = Validator::validate($body, [
            'username' => 'required|min:3',
            'email' => 'required|email',
            'password' => 'required|min:6'
        ]);

        if (!empty($errors)) {
            return $this->response(['errors' => $errors], 400);
        }

        $username = $body['username'];
        $email = $body['email'];
        $password = $body['password'];

        $success = $this->authService->register($username, $email, $password);

        if ($success) {
            return $this->response(['message' => 'User registered successfully'], 201);
        }

        return $this->response(['error' => 'Registration failed'], 500);
    }

    public function forgotPassword() {
        $body = $this->getRequestBody();
        $email = $body['email'] ?? '';

        if (empty($email)) {
            return $this->response(['error' => 'Email is required'], 400);
        }

        $this->authService->requestPasswordReset($email);

        // We return 200 even if the email doesn't exist for security (prevent email enumeration)
        return $this->response(['message' => 'If your email is in our system, you will receive a reset link shortly.']);
    }

    public function resetPassword() {
        $body = $this->getRequestBody();
        $token = $body['token'] ?? '';
        $password = $body['password'] ?? '';

        if (empty($token) || empty($password)) {
            return $this->response(['error' => 'Token and password are required'], 400);
        }

        $success = $this->authService->resetPassword($token, $password);

        if ($success) {
            return $this->response(['message' => 'Password reset successfully']);
        }

        return $this->response(['error' => 'Invalid or expired token'], 400);
    }
}
