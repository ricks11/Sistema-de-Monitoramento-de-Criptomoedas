<?php

namespace Services;

use Config\Db;
use Helpers\JWT;
use Config\Config;
use PDO;

class AuthService {
    private $db;

    public function __construct() {
        $this->db = Db::getConnection();
    }

    public function register($username, $email, $password) {
        $hashedPassword = password_hash($password, PASSWORD_BCRYPT);
        $stmt = $this->db->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
        return $stmt->execute([$username, $email, $hashedPassword]);
    }

    public function login($email, $password) {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['password'])) {
            $payload = [
                'user_id' => $user['id'],
                'email' => $user['email'],
                'exp' => time() + Config::jwtExpiry()
            ];
            return JWT::encode($payload);
        }
        return null;
    }

    public function validateToken($token) {
        return JWT::decode($token);
    }
}
