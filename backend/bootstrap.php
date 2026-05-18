<?php

// Autoload do Composer (Padrão de mercado para projetos robustos)
$composerAutoload = __DIR__ . '/../vendor/autoload.php';

if (file_exists($composerAutoload)) {
    require_once $composerAutoload;
} else {
    // Fallback para autoloader manual caso o composer não tenha sido instalado
    spl_autoload_register(function ($class) {
        $class = str_replace('\\', DIRECTORY_SEPARATOR, $class);
        $file = __DIR__ . DIRECTORY_SEPARATOR . $class . '.php';
        if (file_exists($file)) {
            require_once $file;
        }
    });
}

use Config\Config;
use Core\Response;

// Configuração de ambiente e erros
if (getenv('APP_ENV') === 'development') {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/storage/logs/error.log');
}

// Handler de Exceções Premium
set_exception_handler(function ($exception) {
    error_log($exception);
    if (php_sapi_name() !== 'cli') {
        Response::json([
            'status' => 'error',
            'message' => 'Lamentamos, ocorreu um erro interno no servidor.',
            'debug' => (getenv('APP_ENV') === 'development') ? [
                'type' => get_class($exception),
                'message' => $exception->getMessage(),
                'file' => $exception->getFile(),
                'line' => $exception->getLine()
            ] : null
        ], 500);
    } else {
        echo "\033[31mFatal Error:\033[0m " . $exception->getMessage() . " in " . $exception->getFile() . ":" . $exception->getLine() . "\n";
    }
});

set_error_handler(function ($errno, $errstr, $errfile, $errline) {
    if (!(error_reporting() & $errno)) return false;
    throw new ErrorException($errstr, 0, $errno, $errfile, $errline);
});
