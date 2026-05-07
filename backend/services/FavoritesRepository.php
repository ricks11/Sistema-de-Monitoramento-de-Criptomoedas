<?php

namespace Services;

use Config\Db;
use PDO;

class FavoritesRepository {
    private $db;

    public function __construct() {
        $this->db = Db::getConnection();
    }

    public function getAllByUser($userId) {
        $stmt = $this->db->prepare("SELECT * FROM favorites WHERE user_id = ?");
        $stmt->execute([$userId]);
        return $stmt->fetchAll();
    }

    public function add($userId, $symbol) {
        $stmt = $this->db->prepare("INSERT INTO favorites (user_id, symbol) VALUES (?, ?)");
        return $stmt->execute([$userId, $symbol]);
    }

    public function remove($userId, $symbol) {
        $stmt = $this->db->prepare("DELETE FROM favorites WHERE user_id = ? AND symbol = ?");
        return $stmt->execute([$userId, $symbol]);
    }
}
