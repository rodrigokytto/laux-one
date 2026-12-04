const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;
const PUBLIC_DIR = path.join(__dirname, 'public');

// Servir arquivos estáticos (CSS, JS, imagens, assets)
app.use(express.static(PUBLIC_DIR, {
  maxAge: '1h',
  etag: true
}));

// Healthcheck oficial para Cloud Run e Load Balancer
app.get('/healthz', (req, res) => {
  res.status(200).send('OK');
});

// Rotas homologadas do Portal Laux One
const routes = [
  '/',
  '/equipe',
  '/entrar',
  '/comercial',
  '/estandefacil',
  '/ultra',
  '/contratos',
  '/academia',
  '/agencia-ia',
  '/ponto',
  '/erp',
  '/hubev'
];

routes.forEach((route) => {
  app.get(route, (req, res) => {
    res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
  });
});

// Fallback SPA para qualquer sub-rota interna
app.get('*', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[LAUX ONE] Portal Plataforma ativo e escutando na porta ${PORT}`);
});
