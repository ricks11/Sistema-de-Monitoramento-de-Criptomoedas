<?php

namespace Services;

use Config\Db;
use PDO;

class PortofolioRespository {
    private $db;

    public function __construct() {
        $this->db = Db::getConnection();
    }

    public function getAllByUser($userId) {
        $stmt = $this->db->prepare("SELECT * FROM portfolios WHERE user_id = ?");
        $stmt->execute([$userId]);
        return $stmt->fetchAll();
    }

    public function create($userId, $name) {
        $stmt = $this->db->prepare("INSERT INTO portfolios (user_id, name) VALUES (?, ?)");
        return $stmt->execute([$userId, $name]);
    }

    public function getItems($portfolioId) {
        $stmt = $this->db->prepare("SELECT * FROM portfolio_items WHERE portfolio_id = ?");
        $stmt->execute([$portfolioId]);
        return $stmt->fetchAll();
    }

    public function addItem($portfolioId, $symbol, $amount, $buyPrice) {
        $stmt = $this->db->prepare("INSERT INTO portfolio_items (portfolio_id, symbol, amount, buy_price) VALUES (?, ?, ?, ?)");
        return $stmt->execute([$portfolioId, $symbol, $amount, $buyPrice]);
    }
}
