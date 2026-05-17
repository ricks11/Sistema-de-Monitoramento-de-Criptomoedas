<?php

spl_autoload_register(function ($class) {
    $class = str_replace('\\', DIRECTORY_SEPARATOR, $class);
    $file = __DIR__ . DIRECTORY_SEPARATOR . $class . '.php';
    if (file_exists($file)) {
        require_once $file;
    }
});

use Config\Config;
use Core\Response;
use Core\Router;
use Core\Request;

// Error Reporting based on Environment
if (getenv('APP_ENV') === 'development') {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/storage/logs/error.log');
}

// Global Error Handling
set_exception_handler(function ($exception) {
    error_log($exception);
    Response::json([
        'status' => 'error',
        'message' => 'Internal Server Error',
        'debug' => (getenv('APP_ENV') === 'development') ? $exception->getMessage() : null
    ], 500);
});

set_error_handler(function ($errno, $errstr, $errfile, $errline) {
    if (!(error_reporting() & $errno)) {
        return false;
    }
    throw new ErrorException($errstr, 0, $errno, $errfile, $errline);
});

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
