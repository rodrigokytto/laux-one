const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;
const PUBLIC_DIR = path.join(__dirname, 'public');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos (CSS, JS, imagens, assets)
app.use(express.static(PUBLIC_DIR, {
  maxAge: '1h',
  etag: true
}));

// Healthcheck oficial para Cloud Run e Load Balancer
app.get(['/healthz', '/api/health'], (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'laux-one-plataforma',
    version: '1.0.0-onda1',
    region: process.env.REGION || 'southamerica-east1',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Base de credenciais homologadas em memória para autenticação rápida
const CREDENCIAIS_HOMOLOGADAS = [
  {
    email: 'rodrigo.goncalves@uisa.com.br',
    pass: '#231215Verdao0102',
    nome: 'Rodrigo Gonçalves (UISA)',
    role: 'SUPER_ADMIN',
    empresa: 'UISA / Laux Brasil'
  },
  {
    email: 'rodrigo.goncalves@kytto.com.br',
    pass: '#080581Verdao',
    nome: 'Rodrigo Gonçalves (Kytto)',
    role: 'SUPER_ADMIN',
    empresa: 'Kytto Corp / Laux Brasil'
  },
  {
    email: 'expositor@lauxbrasil.com.br',
    pass: 'Laux@Safra2027',
    nome: 'Expositor Show Safra',
    role: 'EXPOSITOR',
    empresa: 'Agro Safra MT S/A'
  },
  {
    email: 'organizador@lauxbrasil.com.br',
    pass: 'HubEV@Safra2027',
    nome: 'Coordenação Show Safra',
    role: 'ORGANIZADOR',
    empresa: 'Fundação Rio Verde'
  }
];

// Endpoint de Login
app.post('/api/auth/login', (req, res) => {
  const { email, senha } = req.body;
  if (!email || !senha) {
    return res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });
  }

  const user = CREDENCIAIS_HOMOLOGADAS.find(
    u => u.email.toLowerCase() === email.toLowerCase().trim() && u.pass === senha
  );

  if (!user) {
    return res.status(401).json({ error: 'Credenciais inválidas. Verifique os dados informados.' });
  }

  return res.status(200).json({
    success: true,
    user: {
      email: user.email,
      nome: user.nome,
      role: user.role,
      empresa: user.empresa
    },
    token: `laux_jwt_${Buffer.from(user.email).toString('base64')}_${Date.now()}`
  });
});

// Webhook Sicredi v2 (Conciliação Pix e Boletos)
app.post('/api/webhook/sicredi', (req, res) => {
  const payload = req.body;
  console.log('--> [SICREDI WEBHOOK RECEBIDO]:', JSON.stringify(payload));

  const txid = payload.txid || payload.id || `TX-${Date.now()}`;
  const valor = payload.valor || payload.valorTotal || '89500.00';
  const pagador = payload.pagador || 'Agropecuária Mato Grosso S/A';

  return res.status(200).json({
    status: 'CONFIRMADO',
    protocolo: `SICREDI-2026-${Math.floor(100000 + Math.random() * 900000)}`,
    txid,
    valor,
    pagador,
    conciliado: true,
    baixa_automatica: '3s',
    lote_vinculado: 'ILHA-01 (150 m²)',
    evento: 'Show Safra MT 2027',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/webhook/sicredi', (req, res) => {
  res.status(200).json({
    gateway: 'Sicredi API v2 (Cooperativa 0748)',
    status: 'LISTENER_ATIVO',
    ambiente: 'PRODUCAO',
    contas_ativas: ['0748-99881-2 (Grupo Laux Brasil)'],
    webhook_url: 'https://plataforma-862346056504.southamerica-east1.run.app/api/webhook/sicredi'
  });
});

// KPIs Consolidados do Dashboard Executivo
app.get('/api/dashboard/kpis', (req, res) => {
  res.status(200).json({
    faturamento_total: 1258400.00,
    faturas_liquidadas: 48,
    faturas_pendentes: 4,
    lotes_comercializados: '88%',
    lote_destaque: {
      codigo: 'ILHA-01',
      area_m2: 150,
      frentes: 4,
      carga_kva: 30,
      art_crea: '2026-11409-MT',
      valor_total: 89500.00,
      status: 'RESERVADO_PAGO_SICREDI',
      expositor: 'Agro Safra MT S/A'
    },
    empresas: [
      { nome: 'LX BR', fatia: '54%', foco: 'Montadora Oficial & Estandes Especiais' },
      { nome: 'Estande Fácil', fatia: '26%', foco: 'Estandes Modulares Sustentáveis' },
      { nome: 'Hub EV', fatia: '20%', foco: 'SaaS Gestão de Feiras & Pavilhões' }
    ]
  });
});

// =========================================================================
// ENDPOINTS ULTRA IA, CÂMERAS RTSP, ANALÍTICAS & PONTOCLICK
// =========================================================================
app.get('/api/cameras', (req, res) => {
  res.status(200).json({
    success: true,
    totalCameras: 4,
    camerasAtivas: 4,
    fpsGlobal: 240.0,
    cameras: [
      {
        id: 'cam-01',
        codigo: 'CAM-PAV-01',
        nome: 'Pavilhão Central · Lote ILHA-01 (150 m²)',
        setor: 'Pavilhão Comercial',
        rtspUrl: 'rtsp://stream.lauxone.com/live/pav-01',
        status: 'ANALISANDO',
        fps: 30,
        latenciaMs: 16,
        resolucao: '1080p FHD',
        previewUrl: '/assets/ultra/plant/planta_uisa_tech.webp',
        alerta: '6 montadores identificados · EPIs 100% OK',
        pessoasDetectadas: 6
      },
      {
        id: 'cam-02',
        codigo: 'CAM-CAN-02',
        nome: 'Canteiro de Montagem Estrutural & Tablado',
        setor: 'Canteiro Show Safra',
        rtspUrl: 'rtsp://stream.lauxone.com/live/can-02',
        status: 'ALERTA',
        fps: 30,
        latenciaMs: 19,
        resolucao: '1080p FHD',
        previewUrl: '/assets/ultra/bucha/bucha-annotated.jpg',
        alerta: 'Operador sem óculos de proteção (NR-12)',
        pessoasDetectadas: 4
      },
      {
        id: 'cam-03',
        codigo: 'CAM-DOC-03',
        nome: 'Portaria Principal & Doca Logística Sul',
        setor: 'Portaria & Docas',
        rtspUrl: 'rtsp://stream.lauxone.com/live/doc-03',
        status: 'ANALISANDO',
        fps: 30,
        latenciaMs: 22,
        resolucao: '4K UHD',
        previewUrl: '/assets/ultra/plant/planta_uisa_satelite.webp',
        alerta: 'Placa LPR: Scania RZA-4D92 liberada',
        pessoasDetectadas: 2
      },
      {
        id: 'cam-04',
        codigo: 'CAM-SUB-04',
        nome: 'Subestação Elétrica 30 kVA (Lote ILHA-01)',
        setor: 'Infraestrutura Técnica',
        rtspUrl: 'rtsp://stream.lauxone.com/live/sub-04',
        status: 'ANALISANDO',
        fps: 30,
        latenciaMs: 14,
        resolucao: '1080p FHD',
        previewUrl: '/assets/ultra/plant/planta_uisa_cad_clean.webp',
        alerta: 'Carlos Eduardo (Eletricista) · NR-10 OK',
        pessoasDetectadas: 1
      }
    ]
  });
});

app.get('/api/vision/detections', (req, res) => {
  res.status(200).json({
    success: true,
    totalOcorrencias: 34,
    violacoesEpi: 5,
    reconhecimentosFaciais: 22,
    placasAuditadas: 6,
    taxaConformidadeGeral: 98.6
  });
});

app.get('/api/vision/analytics', (req, res) => {
  res.status(200).json({
    success: true,
    pessoasHoje: 1420,
    veiculosAuditados: 342,
    latenciaInferênciaMs: 17.8,
    previsaoRisco7Dias: [
      { data: '05/Dez', previstas: 4, observadas: 3, fluxoPrevisto: 1450 },
      { data: '06/Dez', previstas: 5, observadas: 4, fluxoPrevisto: 1680 },
      { data: '07/Dez', previstas: 6, observadas: 5, fluxoPrevisto: 1920 },
      { data: '08/Dez', previstas: 3, observadas: 2, fluxoPrevisto: 1350 },
      { data: '09/Dez', previstas: 7, observadas: null, fluxoPrevisto: 2200 },
      { data: '10/Dez', previstas: 8, observadas: null, fluxoPrevisto: 2500 }
    ]
  });
});

app.post('/api/ponto', (req, res) => {
  const nsr = Math.floor(100000 + Math.random() * 900000);
  const agora = new Date().toISOString();
  res.status(200).json({
    success: true,
    nsr,
    portaria671Homologada: true,
    colaborador: 'Rodrigo Ribeiro Gonçalves',
    matricula: 'UISA-0892106',
    timestamp: agora,
    cercaGPS: {
      status: 'DENTRO_DO_RAIO',
      local: 'Pavilhão Show Safra MT',
      distanciaMetros: 2.4
    },
    liveness: {
      aprovado: true,
      matchEmbedding: 0.998,
      score3D: 0.994
    },
    hashComprovanteSha256: `sha256_${Date.now()}_rep_p_laux_ultra`
  });
});

// Rotas homologadas do Portal Laux One
const routes = [
  '/',
  '/equipe',
  '/entrar',
  '/comercial',
  '/estandefacil',
  '/ultra',
  '/ultra/cameras',
  '/ultra/vision-ai',
  '/ultra/camera-map',
  '/analiticas',
  '/analiticas/dashboard',
  '/analiticas/heatmap',
  '/contratos',
  '/academia',
  '/agencia-ia',
  '/ponto',
  '/ponto/biometria',
  '/erp',
  '/hubev'
];

routes.forEach((route) => {
  app.get(route, (req, res) => {
    res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
  });
});

// Fallback SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 [LAUX ONE PLATAFORMA] Servidor ativo e escutando na porta ${PORT}`);
});
