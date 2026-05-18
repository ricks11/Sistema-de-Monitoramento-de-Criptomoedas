<?php

namespace Services;

use Config\Db;
use PDO;

class AlertsRepository {
    private $db;

    public function __construct() {
        $this->db = Db::getConnection();
    }

    public function getAllByUser($userId) {
        $stmt = $this->db->prepare("SELECT * FROM alerts WHERE user_id = ?");
        $stmt->execute([$userId]);
        return $stmt->fetchAll();
    }

    public function create($userId, $symbol, $targetPrice, $condition) {
        $stmt = $this->db->prepare("INSERT INTO alerts (user_id, symbol, target_price, `condition`, status) VALUES (?, ?, ?, ?, 'active')");
        return $stmt->execute([$userId, $symbol, $targetPrice, $condition]);
    }

    public function getAllActive() {
        $stmt = $this->db->prepare("
            SELECT a.*, u.email 
            FROM alerts a 
            JOIN users u ON a.user_id = u.id 
            WHERE a.status = 'active'
        ");
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function markAsSent($alertId) {
        $stmt = $this->db->prepare("UPDATE alerts SET status = 'triggered', triggered_at = NOW() WHERE id = ?");
        return $stmt->execute([$alertId]);
    }
}
