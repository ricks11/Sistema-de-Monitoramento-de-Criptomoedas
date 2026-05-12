<?php

namespace Config;

use PDO;
use PDOException;

class Db {
    private static $instance = null;

    public static function getConnection() {
        if (self::$instance === null) {
            try {
                $dsn = "mysql:host=" . Config::dbHost() . ";dbname=" . Config::dbName() . ";charset=utf8mb4";
                self::$instance = new PDO($dsn, Config::dbUser(), Config::dbPass(), [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES => false,
                ]);
            } catch (PDOException $e) {
                // In a production environment, you should log this instead of echo
                die("Connection failed: " . $e->getMessage());
            }
        }
        return self::$instance;
    }
}
