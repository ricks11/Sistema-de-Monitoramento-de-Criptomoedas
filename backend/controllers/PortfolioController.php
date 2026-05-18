<?php

namespace Controllers;

use Core\BaseController;
use Core\Middleware;
use Services\PortfoliosService;

class PortfolioController extends BaseController {
    private $service;

    public function __construct() {
        $this->service = new PortfoliosService();
    }

    public function index() {
        $user = Middleware::auth();
        $summary = $this->service->getPortfolioSummary($user['user_id']);
        return $this->response($summary);
    }

    public function store() {
        $user = Middleware::auth();
        $body = $this->getRequestBody();
        
        if (isset($body['symbol'])) {
            // Adicionar item ao portfólio
            $success = $this->service->addAssetToPortfolio(
                $user['user_id'],
                $body['portfolio_id'],
                $body['symbol'],
                $body['amount'],
                $body['buy_price']
            );
        } else {
            // Criar novo portfólio
            $repository = new \Services\PortfolioRepository();
            $success = $repository->create($user['user_id'], $body['name'] ?? 'Novo Portfólio');
        }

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
