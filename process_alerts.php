<?php

require_once __DIR__ . '/backend/bootstrap.php';

use Services\AlertsService;

echo "A iniciar processamento de alertas...\n";

try {
    $alertsService = new AlertsService();
    $alertsService->processAlerts();
    echo "Processamento concluído com sucesso.\n";
} catch (\Exception $e) {
    echo "Erro ao processar alertas: " . $e->getMessage() . "\n";
}
