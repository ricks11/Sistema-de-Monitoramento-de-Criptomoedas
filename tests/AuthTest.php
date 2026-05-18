<?php

use PHPUnit\Framework\TestCase;
use Services\AuthService;
use Helpers\JWT;

class AuthTest extends TestCase {
    public function testJWTEncodingDecoding() {
        $payload = ['user_id' => 1, 'email' => 'test@example.com'];
        $token = JWT::encode($payload);
        
        $this->assertIsString($token);
        $this->assertCount(3, explode('.', $token));
        
        $decoded = JWT::decode($token);
        $this->assertEquals($payload['user_id'], $decoded['user_id']);
        $this->assertEquals($payload['email'], $decoded['email']);
    }

    public function testInvalidTokenReturnsNull() {
        $decoded = JWT::decode('invalid.token.here');
        $this->assertNull($decoded);
    }
}
