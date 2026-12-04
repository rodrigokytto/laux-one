const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Healthcheck Cloud Run
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'laux-one-sites',
    version: '1.0.0-onda1',
    region: process.env.REGION || 'southamerica-east1',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Redirecionamento de login para o Portal Plataforma
app.get(['/login', '/portal', '/entrar'], (req, res) => {
  const plataformaUrl = process.env.PLATAFORMA_URL || 'https://plataforma-862346056504.southamerica-east1.run.app';
  res.redirect(302, plataformaUrl);
});

// Rotas das marcas do Grupo Laux Brasil
app.get(['/', '/grupo', '/lxbr', '/estandefacil', '/hubev'], (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Fallback SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🌐 [LAUX ONE SITES] Servidor institucional ativo na porta ${PORT}`);
});
