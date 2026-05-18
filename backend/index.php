<?php

require_once __DIR__ . '/bootstrap.php';

use Config\Config;
use Core\Response;
use Core\Router;
use Core\Request;

// CORS Handling
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = Config::allowedOrigins();

if (in_array($origin, $allowedOrigins)) {
    header("Access-Control-Allow-Origin: $origin");
} elseif (empty($origin) && getenv('APP_ENV') === 'development') {
    // Allow requests with no origin (like Postman) in development
    header("Access-Control-Allow-Origin: *");
}

header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

$router = new Router();
$request = new Request();

// Auth Routes
$router->add('POST', '/api/login', 'AuthController@login');
$router->add('POST', '/api/register', 'AuthController@register');
$router->add('POST', '/api/forgot-password', 'AuthController@forgotPassword');
$router->add('POST', '/api/reset-password', 'AuthController@resetPassword');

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
