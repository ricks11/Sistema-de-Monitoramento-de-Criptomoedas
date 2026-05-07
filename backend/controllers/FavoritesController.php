<?php

namespace Controllers;

use Core\BaseController;
use Core\Middleware;
use Services\FavoritesRepository;

class FavoritesController extends BaseController {
    private $repository;

    public function __construct() {
        $this->repository = new FavoritesRepository();
    }

    public function index() {
        $user = Middleware::auth();
        $favorites = $this->repository->getAllByUser($user['user_id']);
        return $this->response($favorites);
    }

    public function store() {
        $user = Middleware::auth();
        $body = $this->getRequestBody();
        $symbol = $body['symbol'] ?? '';

        if (empty($symbol)) {
            return $this->response(['error' => 'Symbol is required'], 400);
        }

        $success = $this->repository->add($user['user_id'], $symbol);

        if ($success) {
            return $this->response(['message' => 'Favorite added successfully'], 201);
        }

        return $this->response(['error' => 'Failed to add favorite'], 500);
    }
}
