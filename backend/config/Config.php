<?php

namespace Config;

class Config {
    const DB_HOST = 'localhost';
    const DB_NAME = 'crypto_monitoring';
    const DB_USER = 'root';
    const DB_PASS = '';

    const JWT_SECRET = 'your_super_secret_key_here';
    const JWT_EXPIRY = 3600; // 1 hour

    const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';
}
