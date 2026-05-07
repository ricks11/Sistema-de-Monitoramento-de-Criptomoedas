<?php

namespace Controllers;

use Core\BaseController;
use Config\Config;

class CRyptoControllers extends BaseController {
    public function list() {
        $url = Config::COINGECKO_API_BASE . "/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false";
        
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
        curl_setopt($ch, CURLOPT_USERAGENT, 'CryptoMonitoringApp/1.0');
        $response = curl_exec($ch);
        curl_close($ch);

        if (!$response) {
            return $this->response(['error' => 'Failed to fetch data from CoinGecko'], 500);
        }

        return $this->response(json_decode($response, true));
    }

    public function show($id) {
        $url = Config::COINGECKO_API_BASE . "/coins/{$id}";
        
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
        curl_setopt($ch, CURLOPT_USERAGENT, 'CryptoMonitoringApp/1.0');
        $response = curl_exec($ch);
        curl_close($ch);

        if (!$response) {
            return $this->response(['error' => 'Failed to fetch data from CoinGecko'], 500);
        }

        return $this->response(json_decode($response, true));
    }
}
