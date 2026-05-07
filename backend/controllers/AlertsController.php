<?php

namespace Controllers;

use Core\BaseController;
use Core\Middleware;
use Services\AlertsReposithory;

class AlertsController extends BaseController {
    private $repository;

    public function __construct() {
        $this->repository = new AlertsReposithory();
    }

    public function index() {
        $user = Middleware::auth();
        $alerts = $this->repository->getAllByUser($user['user_id']);
        return $this->response($alerts);
    }

    public function store() {
        $user = Middleware::auth();
        $body = $this->getRequestBody();
        $symbol = $body['symbol'] ?? '';
        $targetPrice = $body['target_price'] ?? 0;
        $condition = $body['condition'] ?? 'above';

        if (empty($symbol) || $targetPrice <= 0) {
            return $this->response(['error' => 'Symbol and target price are required'], 400);
        }

        $success = $this->repository->create($user['user_id'], $symbol, $targetPrice, $condition);

        if ($success) {
            return $this->response(['message' => 'Alert created successfully'], 201);
        }

        return $this->response(['error' => 'Failed to create alert'], 500);
    }
}
