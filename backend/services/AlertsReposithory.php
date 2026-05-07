<?php

namespace Services;

use Config\Db;
use PDO;

class AlertsReposithory {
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
        $stmt = $this->db->prepare("INSERT INTO alerts (user_id, symbol, target_price, `condition`) VALUES (?, ?, ?, ?)");
        return $stmt->execute([$userId, $symbol, $targetPrice, $condition]);
    }
}
