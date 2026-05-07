<?php

namespace Controllers;

use Core\BaseController;
use Core\Middleware;
use Services\PortofolioRespository;

class PortfolioController extends BaseController {
    private $repository;

    public function __construct() {
        $this->repository = new PortofolioRespository();
    }

    public function index() {
        $user = Middleware::auth();
        $portfolios = $this->repository->getAllByUser($user['user_id']);
        
        foreach ($portfolios as &$portfolio) {
            $portfolio['items'] = $this->repository->getItems($portfolio['id']);
        }

        return $this->response($portfolios);
    }

    public function store() {
        $user = Middleware::auth();
        $body = $this->getRequestBody();
        $name = $body['name'] ?? 'Meu Portfólio';

        $success = $this->repository->create($user['user_id'], $name);

        if ($success) {
            return $this->response(['message' => 'Portfolio created successfully'], 201);
        }

        return $this->response(['error' => 'Failed to create portfolio'], 500);
    }
}
