<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

spl_autoload_register(function ($class) {
    $class = str_replace('\\', DIRECTORY_SEPARATOR, $class);
    $file = __DIR__ . DIRECTORY_SEPARATOR . $class . '.php';
    if (file_exists($file)) {
        require_once $file;
    }
});

use Core\Router;
use Core\Request;

$router = new Router();
$request = new Request();

// Auth Routes
$router->add('POST', '/api/login', 'AuthController@login');
$router->add('POST', '/api/register', 'AuthController@register');

// Crypto Routes
$router->add('GET', '/api/crypto/list', 'CryptoController@list');
$router->add('GET', '/api/crypto/{id}', 'CryptoController@show');

// Portfolio Routes
$router->add('GET', '/api/portfolio', 'PortfolioController@index');
$router->add('POST', '/api/portfolio', 'PortfolioController@store');
$router->add('GET', '/api/portfolio/export', 'PortfolioController@export');

// Favorites Routes
$router->add('GET', '/api/favorites', 'FavoritesController@index');
$router->add('POST', '/api/favorites', 'FavoritesController@store');

// Alerts Routes
$router->add('GET', '/api/alerts', 'AlertsController@index');
$router->add('POST', '/api/alerts', 'AlertsController@store');

$router->dispatch($request->getMethod(), $request->getUri());
