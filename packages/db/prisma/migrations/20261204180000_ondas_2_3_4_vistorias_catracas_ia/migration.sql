-- Migration Oficial Laux One: Ondas 2, 3 e 4 (Vistorias LX BR, Catracas Hub EV, Ordens de Servico e Agencia IA)

DO $$ BEGIN
    CREATE TYPE "StatusOS" AS ENUM ('EM_ABERTO', 'EM_EXECUCAO', 'CONCLUIDO', 'CANCELADO');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

ALTER TABLE "OrdemServico" ADD COLUMN IF NOT EXISTS "lote" TEXT DEFAULT 'A-12';
ALTER TABLE "OrdemServico" ADD COLUMN IF NOT EXISTS "tecnico" TEXT;
ALTER TABLE "OrdemServico" ADD COLUMN IF NOT EXISTS "whatsappNotificado" BOOLEAN DEFAULT false;
ALTER TABLE "OrdemServico" ADD COLUMN IF NOT EXISTS "concluidoEm" TIMESTAMP(3);

CREATE TABLE IF NOT EXISTS "Vistoria" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "estandeId" TEXT NOT NULL REFERENCES "Estande"("id") ON DELETE CASCADE,
    "canteiro" TEXT NOT NULL DEFAULT 'Pavilhão Principal',
    "responsavel" TEXT NOT NULL,
    "nivelamentoPiso" BOOLEAN NOT NULL DEFAULT true,
    "eletricaDR" BOOLEAN NOT NULL DEFAULT true,
    "comunicacaoVisual" BOOLEAN NOT NULL DEFAULT true,
    "climatizacao" BOOLEAN NOT NULL DEFAULT true,
    "assinaturaBase64" TEXT,
    "fotoUrl" TEXT,
    "artCrea" TEXT NOT NULL DEFAULT '2026-11409-MT',
    "observacoes" TEXT,
    "status" TEXT NOT NULL DEFAULT 'HOMOLOGADO',
    "realizadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "ControleAcessoLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "credencialId" TEXT NOT NULL REFERENCES "Credencial"("id") ON DELETE CASCADE,
    "portaria" TEXT NOT NULL DEFAULT 'Portaria Principal 01',
    "direcao" TEXT NOT NULL DEFAULT 'ENTRADA',
    "horario" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modoOffline" BOOLEAN NOT NULL DEFAULT false,
    "sincronizadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "AgenciaIABriefing" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "eventoSlug" TEXT NOT NULL,
    "expositorNome" TEXT NOT NULL,
    "empresa" TEXT NOT NULL,
    "metragem" DOUBLE PRECISION NOT NULL,
    "estilo" TEXT NOT NULL,
    "cargaKva" DOUBLE PRECISION NOT NULL,
    "memorialTexto" TEXT NOT NULL,
    "geradoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indices para alta performance
CREATE INDEX IF NOT EXISTS "idx_vistoria_estande" ON "Vistoria"("estandeId");
CREATE INDEX IF NOT EXISTS "idx_acesso_credencial" ON "ControleAcessoLog"("credencialId");
CREATE INDEX IF NOT EXISTS "idx_briefing_evento" ON "AgenciaIABriefing"("eventoSlug");
