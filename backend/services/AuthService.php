<?php

namespace Services;

use Config\Db;
use Helpers\JWT;
use Config\Config;
use PDO;
use Services\EmailService;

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

    public function requestPasswordReset($email) {
        $stmt = $this->db->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        // Always return true to prevent email enumeration
        if (!$user) {
            return true;
        }

        $token = bin2hex(random_bytes(32));
        $expiresAt = date('Y-m-d H:i:s', time() + 3600); // 1 hour expiry

        // Clear any existing tokens for this email
        $stmt = $this->db->prepare("DELETE FROM password_resets WHERE email = ?");
        $stmt->execute([$email]);

        $stmt = $this->db->prepare("INSERT INTO password_resets (email, token, expires_at) VALUES (?, ?, ?)");
        $stmt->execute([$email, $token, $expiresAt]);

        $resetLink = "http://localhost:4200/auth/reset-password?token=" . $token;
        
        $subject = "🔒 Recuperar Password - CryptoMonitor";
        $htmlBody = "
        <div style='font-family: sans-serif; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; padding: 20px;'>
            <h2 style='color: #6366F1;'>Recuperação de Password</h2>
            <p>Recebemos um pedido para redefinir a sua password na CryptoMonitor.</p>
            <p>Clique no botão abaixo para escolher uma nova password:</p>
            <div style='text-align: center; margin: 30px 0;'>
                <a href='$resetLink' style='background-color: #6366F1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;'>Redefinir Password</a>
            </div>
            <p style='font-size: 14px; color: #666;'>Este link expira em 1 hora. Se não solicitou esta alteração, pode ignorar este e-mail.</p>
            <hr style='border: 0; border-top: 1px solid #eee; margin: 20px 0;'>
            <p style='font-size: 12px; color: #71717A;'>CryptoMonitor Team</p>
        </div>
        ";

        return EmailService::send($email, $subject, $htmlBody);
    }

    public function resetPassword($token, $newPassword) {
        $stmt = $this->db->prepare("SELECT email FROM password_resets WHERE token = ? AND expires_at > NOW()");
        $stmt->execute([$token]);
        $reset = $stmt->fetch();

        if (!$reset) {
            return false;
        }

        $email = $reset['email'];
        $hashedPassword = password_hash($newPassword, PASSWORD_BCRYPT);

        try {
            $this->db->beginTransaction();

            $stmt = $this->db->prepare("UPDATE users SET password = ? WHERE email = ?");
            $stmt->execute([$hashedPassword, $email]);

            $stmt = $this->db->prepare("DELETE FROM password_resets WHERE email = ?");
            $stmt->execute([$email]);

            $this->db->commit();
            return true;
        } catch (\Exception $e) {
            if ($this->db->inTransaction()) {
                $this->db->rollBack();
            }
            return false;
        }
    }
}
