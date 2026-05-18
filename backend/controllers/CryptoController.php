<?php

namespace Controllers;

use Core\BaseController;
use Config\Config;
use Helpers\Cache;

class CryptoController extends BaseController {
    public function list() {
        $cacheKey = 'crypto_list';
        $cachedData = Cache::get($cacheKey);
        if ($cachedData) {
            return $this->response($cachedData);
        }

        $url = Config::coingeckoApiBase() . "/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false";
        $data = $this->fetchFromApi($url);

        if (!$data) {
            return $this->response(['error' => 'Failed to fetch data from CoinGecko'], 500);
        }

        Cache::set($cacheKey, $data, 300); // Cache for 5 minutes
        return $this->response($data);
    }

    public function show($id) {
        $cacheKey = "crypto_show_{$id}";
        $cachedData = Cache::get($cacheKey);
        if ($cachedData) {
            return $this->response($cachedData);
        }

        $url = Config::coingeckoApiBase() . "/coins/{$id}";
        $data = $this->fetchFromApi($url);

        if (!$data) {
            return $this->response(['error' => 'Failed to fetch data from CoinGecko'], 500);
        }

        Cache::set($cacheKey, $data, 300); // Cache for 5 minutes
        return $this->response($data);
    }

    public function getPrice(string $symbol) {
        $cacheKey = "crypto_price_{$symbol}";
        $cachedData = Cache::get($cacheKey);
        if ($cachedData) {
            return $cachedData;
        }

        // Buscar preço atual via API
        $url = Config::coingeckoApiBase() . "/simple/price?ids={$symbol}&vs_currencies=usd";
        $data = $this->fetchFromApi($url);

        if ($data && isset($data[$symbol]['usd'])) {
            $result = ['price' => $data[$symbol]['usd']];
            Cache::set($cacheKey, $result, 60); // Cache por 1 minuto para alertas
            return $result;
        }

        return null;
    }

    private function fetchFromApi(string $url) {
        $headers = ['Accept: application/json'];
        $apiKey = Config::coingeckoApiKey();
        if ($apiKey !== '') {
            $headers[] = 'x_cg_demo_api_key: ' . $apiKey;
        }

        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
        curl_setopt($ch, CURLOPT_USERAGENT, 'CryptoMonitoringApp/1.0');
        curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
        $response = curl_exec($ch);
        $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($status !== 200) {
            return null;
        }

        return json_decode($response, true);
    }
}
