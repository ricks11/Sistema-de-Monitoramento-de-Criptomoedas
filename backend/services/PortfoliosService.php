<?php

namespace Services;

use Controllers\CryptoController;

class PortfoliosService {
    private $repository;
    private $cryptoController;

    public function __construct() {
        $this->repository = new PortfolioRepository();
        $this->cryptoController = new CryptoController();
    }

    /**
     * Obtém o resumo consolidado do portfólio de um utilizador, 
     * incluindo lucros/prejuízos em tempo real.
     */
    public function getPortfolioSummary($userId) {
        $portfolios = $this->repository->getAllByUser($userId);
        $summary = [];

        foreach ($portfolios as $portfolio) {
            $items = $this->repository->getItems($portfolio['id']);
            $portfolioValue = 0;
            $portfolioProfit = 0;
            $enrichedItems = [];

            foreach ($items as $item) {
                $cryptoData = $this->cryptoController->getPrice($item['symbol']);
                $currentPrice = $cryptoData['price'] ?? 0;
                
                $currentValue = $item['amount'] * $currentPrice;
                $costBasis = $item['amount'] * $item['buy_price'];
                $profit = $currentValue - $costBasis;
                $profitPercentage = $costBasis > 0 ? ($profit / $costBasis) * 100 : 0;

                $enrichedItems[] = array_merge($item, [
                    'current_price' => $currentPrice,
                    'current_value' => $currentValue,
                    'profit' => $profit,
                    'profit_percentage' => $profitPercentage
                ]);

                $portfolioValue += $currentValue;
                $portfolioProfit += $profit;
            }

            $summary[] = [
                'id' => $portfolio['id'],
                'name' => $portfolio['name'],
                'total_value' => $portfolioValue,
                'total_profit' => $portfolioProfit,
                'profit_percentage' => $portfolioValue > 0 ? ($portfolioProfit / ($portfolioValue - $portfolioProfit)) * 100 : 0,
                'items' => $enrichedItems
            ];
        }

        return $summary;
    }

    public function addAssetToPortfolio($userId, $portfolioId, $symbol, $amount, $buyPrice) {
        // Validação básica de posse do portfólio
        $portfolios = $this->repository->getAllByUser($userId);
        $owned = false;
        foreach ($portfolios as $p) {
            if ($p['id'] == $portfolioId) {
                $owned = true;
                break;
            }
        }

        if (!$owned) {
            throw new \Exception("Portfólio não encontrado ou não pertence ao utilizador.");
        }

        return $this->repository->addItem($portfolioId, $symbol, $amount, $buyPrice);
    }
}
