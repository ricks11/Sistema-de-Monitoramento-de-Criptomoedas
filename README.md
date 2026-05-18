 # 🚀 Ricks Wallet - Premium Crypto Monitoring

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Company](https://img.shields.io/badge/company-Tavares%20Royale%2C%20Inc.-indigo)

Sistema avançado de monitoramento de criptomoedas com gestão de portfólio em tempo real, alertas de preço via e-mail e suporte multi-idioma.

## 🛠️ Stack Tecnológica

- **Backend:** PHP 8.1+ (Arquitetura MVC customizada)
- **Frontend:** Angular 16+ (Design System customizado)
- **Base de Dados:** MySQL / MariaDB
- **Dependências:** Composer (PHPMailer, PHPUnit, Dotenv)

## 📦 Instalação e Configuração

### Pré-requisitos
- PHP 8.1 ou superior
- MySQL
- Composer
- Node.js & npm (para o frontend)

### Passo 1: Backend
1. Clone o repositório.
2. Instale as dependências:
   ```bash
   composer install
   ```
3. Configure o ficheiro `.env` baseado no `.env.example`:
   ```env
   DB_HOST=seu_host
   DB_NAME=ricks_wallet
   DB_USER=seu_utilizador
   DB_PASS=sua_senha
   JWT_SECRET=sua_chave_secreta
   MAIL_HOST=smtp.hostinger.com
   MAIL_USER=seu_email
   MAIL_PASS=sua_senha_email
   ```
4. Importe o esquema da base de dados: `database.sql`.

### Passo 2: Frontend
1. Aceda à pasta `frontend`.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   ng serve
   ```

### Passo 3: Alertas Automáticos (Cron Job)
Para que os alertas de preço funcionem, configure uma tarefa cron no seu servidor:
```bash
*/5 * * * * php /caminho/para/projeto/process_alerts.php
```

## 📚 API Spec (Resumo)

### Autenticação
- `POST /api/register` - Registo de novo utilizador.
- `POST /api/login` - Login e obtenção de token JWT.

### Criptomoedas
- `GET /api/crypto/list` - Lista de moedas (com cache).
- `GET /api/crypto/{id}` - Detalhes de uma moeda específica.

### Portfólio
- `GET /api/portfolio` - Resumo consolidado com lucros/prejuízos.
- `POST /api/portfolio` - Criar portfólio ou adicionar ativo.
- `GET /api/portfolio/export` - Exportar dados em CSV.

### Alertas
- `GET /api/alerts` - Lista de alertas do utilizador.
- `POST /api/alerts` - Criar novo alerta de preço.

## 🧪 Testes
Execute a suite de testes unitários:
```bash
./vendor/bin/phpunit tests
```

---
Desenvolvido com ❤️ pela **Tavares Royale, Inc.**
