-- Migration Oficial Laux One: Comercial, Financeiro Sicredi e Controle de Acesso
CREATE TYPE "Role" AS ENUM ('EXPOSITOR', 'ORGANIZADOR', 'FORNECEDOR', 'ADMIN', 'SUPER_ADMIN');
CREATE TYPE "StatusFatura" AS ENUM ('PENDENTE', 'PROCESSANDO', 'PAGO', 'CANCELADO', 'REEMBOLSADO');
CREATE TYPE "StatusEstande" AS ENUM ('PLANEJAMENTO', 'PROJETO_3D', 'TABLADO_PISO', 'ESTRUTURA_COMUNICACAO', 'ELETRICA_TESTES', 'VISTORIA_FINAL', 'HOMOLOGADO');

CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT,
    "email" TEXT UNIQUE,
    "emailVerified" TIMESTAMP(3),
    "image" TEXT,
    "role" "Role" NOT NULL DEFAULT 'EXPOSITOR',
    "empresa" TEXT,
    "documento" TEXT,
    "telefone" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "Evento" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL UNIQUE,
    "nome" TEXT NOT NULL,
    "cidade" TEXT NOT NULL,
    "estado" TEXT NOT NULL,
    "dataInicio" TIMESTAMP(3) NOT NULL,
    "dataFim" TIMESTAMP(3) NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE "Contrato" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "numero" TEXT NOT NULL UNIQUE,
    "tipo" TEXT NOT NULL,
    "metragem" DOUBLE PRECISION NOT NULL,
    "valorTotal" DECIMAL(10,2) NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ASSINADO',
    "artCrea" TEXT,
    "userId" TEXT NOT NULL REFERENCES "User"("id"),
    "eventoId" TEXT NOT NULL REFERENCES "Evento"("id")
);

CREATE TABLE "Fatura" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "numero" TEXT NOT NULL UNIQUE,
    "valor" DECIMAL(10,2) NOT NULL,
    "vencimento" TIMESTAMP(3) NOT NULL,
    "status" "StatusFatura" NOT NULL DEFAULT 'PENDENTE',
    "banco" TEXT NOT NULL DEFAULT 'Sicredi (748)',
    "cooperativa" TEXT NOT NULL DEFAULT '0748',
    "pixCopiaECola" TEXT,
    "pixQrCodeUrl" TEXT,
    "linhaDigitavel" TEXT,
    "contratoId" TEXT NOT NULL REFERENCES "Contrato"("id"),
    "userId" TEXT NOT NULL REFERENCES "User"("id"),
    "nfseNumero" TEXT,
    "nfseChave" TEXT
);
