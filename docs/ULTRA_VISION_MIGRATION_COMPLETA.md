# Documentação Técnica: Ecossistema de Visão Computacional, Câmeras RTSP, Analíticas e PontoClick REP-P no Laux One

Este documento consolida a migração completa, integral e 100% autônoma de todas as capacidades de Visão Computacional, Inteligência Artificial de Borda, Monitoramento de Câmeras RTSP, Auditoria Regulatória de EPIs (NR-10, NR-12, NR-35), Reconhecimento de Placas Veiculares (LPR/ANPR), Análise Preditiva de Fluxo/Risco e Controle de Ponto Biométrico Homologado (Portaria 671 MTE / REP-P) para o projeto **Laux One (Cris)** (`rodrigokytto/laux-one`), adaptado integralmente ao **Design System Pure Light & Air**.

---

## 1. Arquitetura do Sistema e Independência do Ultra

O sistema foi arquitetado para ser **completamente independente e autossuficiente**, não dependendo de chamadas, deploys ou repositórios externos do ecossistema Ultra. A estrutura técnica é composta por quatro pilares complementares:

```
laux-one/
├── services/
│   └── vision-liveness/                # Microserviço autônomo FastAPI + ONNX (Liveness 3D & Face Recognition)
│       ├── app/
│       │   ├── main.py                 # Endpoints REST de liveness, matching e galeria facial
│       │   ├── analyzer.py             # Analisador de texturas, piscar de olhos e desafio 3D
│       │   ├── model.py                # Pipeline de inferência com MiniFASNet e RetinaFace
│       │   ├── recognition.py          # Extrator de embeddings SFace e galeria local
│       │   └── config.py               # Variáveis de ambiente e calibração
│       ├── models/                     # Modelos neurais locais embarcados (ONNX / Caffe)
│       │   ├── MiniFASNetV1SE.onnx      # Silent Face Anti-Spoofing V1
│       │   ├── MiniFASNetV2.onnx        # Silent Face Anti-Spoofing V2
│       │   ├── Widerface-RetinaFace.caffemodel
│       │   ├── deploy.prototxt
│       │   ├── face_detection_yunet_2023mar.onnx
│       │   └── face_recognition_sface_2021dec.onnx
│       └── Dockerfile                  # Containerização independente para Cloud Run ou Docker local
│
├── packages/
│   ├── vision-engine/                  # Pacote TypeScript central compilado (@laux-one/vision-engine)
│   │   ├── src/
│   │   │   ├── types.ts                # Tipagens de Câmeras, EPIs, LPR, Geofences e AFD
│   │   │   ├── portaria671AfdEngine.ts # Gerador oficial de arquivos AFD e AFDT (Portaria 671 MTE)
│   │   │   ├── epiAuditEngine.ts       # Regras normativas NR-10 (Elétrica), NR-12 (Máquinas), NR-35 (Altura)
│   │   │   ├── licensePlateRecognitionEngine.ts # Reconhecimento e validação de placas Mercosul
│   │   │   ├── wahaWhatsAppDispatcher.ts # Despacho automático de laudos para WhatsApp Cloud API
│   │   │   ├── fovGeometricEngine.ts   # Cálculo trigonométrico de cones de visão e cobertura espacial
│   │   │   ├── predictiveRiskEngine.ts # Modelagem ARIMA + LSTM para previsão de fluxo e infrações
│   │   │   └── index.ts                # Ponto de exportação central
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── db/
│       └── prisma/
│           ├── schema.prisma           # Modelos: Camera, OcorrenciaIA, AuditoriaEPI, RegistroPlaca, etc.
│           └── seed.ts                 # Semente autônoma com câmeras, geofences, colaboradores e telemetria
│
├── apps/
│   └── plataforma/
│       ├── server.js                   # Servidor Express com APIs de câmeras, IA, analíticas e ponto
│       ├── src/
│       │   ├── app/                    # Rotas Next.js 14 (/ultra/cameras, /ultra/vision-ai, /ponto, etc.)
│       │   └── components/ultra/       # Componentes React Pure Light & Air
│       │       ├── MultiCameraLiveView.tsx
│       │       ├── VisionAIDetection.tsx
│       │       ├── SecurityAnalytics.tsx
│       │       └── PontoClickBiometrico.tsx
│       └── public/
│           ├── index.html              # SPA Corporativa completa com todos os módulos interativos
│           └── assets/                 # Plantas técnicas e screenshots de homologação
│
└── deploy/
    └── docker-compose.ultra-standalone.yml # Orquestração completa (Plataforma + Liveness + WAHA + Postgres)
```

---

## 2. Motores de Inteligência Artificial e Segurança

### 2.1. Visão Computacional de Borda & Câmeras RTSP
- Ingestão contínua de streams RTSP H.264/H.265 de baixa latência (< 20ms).
- Grades de visualização adaptativas: 1x1 (Foco), 2x2 (Quad), 3x3 (Grid) e 4x4 (Wall).
- Bounding boxes de inferência em borda com identificação facial, cálculo de conformidade e indicação de status.
- Presets rápidos por área: Pavilhão & Ilha-01, Canteiro de Obras, Portaria & Docas LPR, e Subestação Elétrica 30 kVA.

### 2.2. Auditoria Regulatória de EPIs (Normas MTE)
- **NR-10 (Segurança em Instalações e Serviços em Eletricidade):** Exigência de capacete classe B, óculos de proteção, vestimenta antichama ATPV e luvas isolantes de alta tensão para intervenções em subestações.
- **NR-12 (Segurança no Trabalho em Máquinas e Equipamentos):** Exigência de óculos de proteção de policarbonato anti-impacto, botinas com bico de aço e protetor auricular durante cortes de perfis de alumínio e marcenaria.
- **NR-35 (Trabalho em Altura):** Exigência de capacete com fita jugular ajustada, cinto de segurança tipo paraquedista e talabarte duplo ancorado em linha de vida homologada com ART.
- **Laudo Pericial Automatizado:** Ao detectar uma infração, o sistema gera instantaneamente um laudo pericial com hash SHA-256 e aciona o despacho imediato para o grupo de WhatsApp dos encarregados via WAHA Cloud API.

### 2.3. Reconhecimento de Placas Veiculares (LPR/ANPR)
- Suporte nativo ao formato Mercosul (`[A-Z]{3}[0-9][A-Z0-9][0-9]{2}`) e formato tradicional (`[A-Z]{3}[0-9]{4}`).
- Cruzamento automático com o manifesto de carga da transportadora, liberando entrada nas Docas Sul e gerando alerta em caso de veículo não autorizado.

### 2.4. Cones de Visão Geométrica (F.O.V.) em Planta Baixa
- Mapeamento geoespacial das câmeras sobre a planta arquitetônica de engenharia.
- Projeção trigonométrica do feixe ótico (abertura angular de 30° a 120° e alcance de 5m a 50m).
- Verificação de cobertura e identificação de pontos cegos.

### 2.5. Heatmap de Circulação & Analíticas Preditivas (7 Dias)
- Rastreamento não-invasivo de fluxo de público e tempo de permanência (*dwell time*).
- Mapa de calor 2D espacial sobre a planta baixa técnica com hotspots térmicos colorimétricos dinâmicos.
- Matriz horária de fluxo por setor e projeção preditiva de 7 dias com modelo ARIMA + LSTM.

### 2.6. PontoClick Ultra REP-P (Portaria 671 MTE)
- Sistema REP-P (Registrador Eletrônico de Ponto via Programa) homologado conforme Portaria 671/2021 do MTE.
- Prova de vida passiva 3D (*liveness*) anti-spoofing e verificação facial biométrica com embeddings 128-d / 512-d.
- Validação de cerca eletrônica GPS (precisão de raio de 3m no Pavilhão Show Safra MT).
- Emissão instantânea de comprovante digital com Número Sequencial de Registro (NSR), carimbo de data/hora e assinatura hash SHA-256.
- **Exportador Oficial de Arquivo AFD e AFDT:** Gera o arquivo texto padronizado com Registro Tipo 1 (Cabeçalho com CNPJ), Registro Tipo 2 (Trabalhador), Registro Tipo 3 (Marcação com NSR e CPF) e Registro Tipo 9 (Trailer totalizador com hash).

---

## 3. Como Executar a Stack Autônoma

### Execução via Docker Compose (Stack Completa)
```bash
cd /home/ubuntu/repos/laux-one/deploy
docker compose -f docker-compose.ultra-standalone.yml up -d
```

### Execução do Servidor Express Local
```bash
cd /home/ubuntu/repos/laux-one/apps/plataforma
npm install
npm start
```
Acesse `http://localhost:8080` no navegador.

### Compilação do Pacote de Visão Computacional
```bash
cd /home/ubuntu/repos/laux-one/packages/vision-engine
pnpm install
pnpm run build
```

---
*Ecossistema Laux One · Grupo Laux Brasil (LX BR, Estande Fácil e Hub EV) · 2026/2027*
