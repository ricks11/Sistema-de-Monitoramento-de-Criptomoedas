<?php

namespace Controllers;

use Core\BaseController;
use Core\Middleware;
use Services\PortfolioRepository;

class PortfolioController extends BaseController {
    private $repository;

    public function __construct() {
        $this->repository = new PortfolioRepository();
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

    public function export() {
        $user = Middleware::auth();
        $portfolios = $this->repository->getAllByUser($user['user_id']);
        
        header('Content-Type: text/csv');
        header('Content-Disposition: attachment; filename="portfolio.csv"');
        
        $output = fopen('php://output', 'w');
        fputcsv($output, ['ID', 'Nome', 'Data de Criação']);
        
        foreach ($portfolios as $portfolio) {
            fputcsv($output, [$portfolio['id'], $portfolio['name'], $portfolio['created_at']]);
        }
        
        fclose($output);
        exit;
    }
}
