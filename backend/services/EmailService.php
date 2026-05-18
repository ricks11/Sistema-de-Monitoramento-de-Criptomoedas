<?php

namespace Services;

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use Config\Config;

class EmailService {
    /**
     * Envia e-mails utilizando PHPMailer para garantir entrega via SMTP seguro.
     */
    public static function send($to, $subject, $body, $isHtml = true) {
        $mail = new PHPMailer(true);

        try {
            // Configurações do Servidor
            $mail->isSMTP();
            $mail->Host       = Config::mailHost();
            $mail->SMTPAuth   = true;
            $mail->Username   = Config::mailUser();
            $mail->Password   = Config::mailPass();
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; // TLS/SSL automático
            $mail->Port       = Config::mailPort();
            $mail->CharSet    = 'UTF-8';

            // Destinatários
            $mail->setFrom(Config::mailFrom(), 'Ricks Wallet Support');
            $mail->addAddress($to);

            // Conteúdo
            $mail->isHTML($isHtml);
            $mail->Subject = $subject;
            $mail->Body    = $body;

            $mail->send();
            return true;
        } catch (Exception $e) {
            error_log("Erro no EmailService: {$mail->ErrorInfo}");
            return false;
        }
    }

    public static function sendPriceAlert($email, $symbol, $price, $condition, $targetPrice) {
        $subject = "🚀 Alerta de Preço: $symbol na Ricks Wallet";
        $direction = $condition === 'above' ? 'subiu acima de' : 'caiu abaixo de';
        
        $htmlBody = "
        <div style='font-family: sans-serif; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; padding: 20px;'>
            <h2 style='color: #6366F1;'>Olá da Ricks Wallet!</h2>
            <p>O mercado está a mover-se! O seu alerta para <strong>$symbol</strong> foi disparado.</p>
            <div style='background: #f4f4f5; padding: 15px; border-radius: 8px; margin: 20px 0;'>
                <p style='margin: 5px 0;'>Condição: <strong>$direction</strong></p>
                <p style='margin: 5px 0;'>Preço Alvo: <span style='color: #10B981; font-weight: bold;'>$ " . number_format($targetPrice, 2) . "</span></p>
                <p style='margin: 5px 0;'>Preço Atual: <span style='color: #6366F1; font-weight: bold;'>$ " . number_format($price, 2) . "</span></p>
            </div>
            <p>Aceda ao seu dashboard para gerir os seus ativos.</p>
            <hr style='border: 0; border-top: 1px solid #eee; margin: 20px 0;'>
            <p style='font-size: 12px; color: #71717A;'>Este é um e-mail automático enviado pela Tavares Royale, Inc. Por favor, não responda a este e-mail.</p>
        </div>
        ";

        return self::send($email, $subject, $htmlBody);
    }
}
