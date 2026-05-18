<?php

namespace Services;

use Config\Config;
use Helpers\Cache;

class AlertsService {
    private $repository;
    private $cryptoController;

    public function __construct() {
        $this->repository = new AlertsRepository();
        $this->cryptoController = new \Controllers\CryptoController();
    }

    public function processAlerts() {
        // Buscar todos os alertas ativos (simplificado: busca todos)
        // Em produção, você buscaria apenas alertas não disparados ou com throttle
        $alerts = $this->repository->getAllActive(); // Precisamos adicionar este método no Repo

        if (empty($alerts)) return;

        foreach ($alerts as $alert) {
            $currentPrice = $this->getCurrentPrice($alert['symbol']);
            if (!$currentPrice) continue;

            $shouldNotify = false;
            if ($alert['condition'] === 'above' && $currentPrice >= $alert['target_price']) {
                $shouldNotify = true;
            } elseif ($alert['condition'] === 'below' && $currentPrice <= $alert['target_price']) {
                $shouldNotify = true;
            }

            if ($shouldNotify) {
                // Obter e-mail do utilizador (precisamos do Repo de Users ou join)
                $email = $alert['email']; // Supondo que o join já traz o email
                EmailService::sendPriceAlert($email, $alert['symbol'], $currentPrice, $alert['condition'], $alert['target_price']);
                
                // Marcar como disparado ou remover
                $this->repository->markAsSent($alert['id']);
            }
        }
    }

    private function getCurrentPrice($symbol) {
        // Usar o controller de crypto que já tem lógica de cache e API
        $response = $this->cryptoController->getPrice($symbol);
        return $response['price'] ?? null;
    }
}
