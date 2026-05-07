<?php

namespace Core;

class Router {
    protected $routes = [];

    public function add($method, $path, $callback) {
        $path = preg_replace('/\//', '\\/', $path);
        $path = preg_replace('/\{([a-z]+)\}/', '(?P<\1>[a-z0-9-]+)', $path);
        $path = '/^' . $path . '$/i';
        $this->routes[] = [
            'method' => $method,
            'path' => $path,
            'callback' => $callback
        ];
    }

    public function dispatch($method, $uri) {
        $uri = parse_url($uri, PHP_URL_PATH);
        // Remove /backend/ if present
        $uri = str_replace('/backend', '', $uri);
        if ($uri == '') $uri = '/';

        foreach ($this->routes as $route) {
            if ($route['method'] === $method && preg_match($route['path'], $uri, $matches)) {
                $params = array_filter($matches, 'is_string', ARRAY_FILTER_USE_KEY);
                return $this->execute($route['callback'], $params);
            }
        }

        http_response_code(404);
        echo json_encode(['error' => 'Route not found']);
    }

    protected function execute($callback, $params) {
        if (is_callable($callback)) {
            return call_user_func_array($callback, $params);
        }

        if (is_string($callback)) {
            list($controller, $method) = explode('@', $callback);
            $controller = "Controllers\\$controller";
            $controllerInstance = new $controller();
            return call_user_func_array([$controllerInstance, $method], $params);
        }
    }
}
