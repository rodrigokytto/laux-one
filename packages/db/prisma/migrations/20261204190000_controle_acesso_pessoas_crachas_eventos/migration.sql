-- Migration Oficial Laux One: Controle Total de Acesso de Pessoas e Impressão de Credenciais Personalizadas por Evento

ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "nomeCracha" TEXT;
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "empresa" TEXT DEFAULT 'Grupo Laux Brasil';
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "documento" TEXT;
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "email" TEXT;
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "telefone" TEXT;
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "fotoUrl" TEXT;
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "categoria" TEXT DEFAULT 'EXPOSITOR';
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "eventoSlug" TEXT DEFAULT 'show-safra-2027';
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "loteEstande" TEXT DEFAULT 'Lote A-12';
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "zonasAutorizadas" TEXT DEFAULT 'PAVILHAO,CANTEIRO,VIP';
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "horarioPermitido" TEXT DEFAULT 'INTEGRAL';
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "codigoBarras" TEXT;
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "ativo" BOOLEAN DEFAULT true;
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "bloqueado" BOOLEAN DEFAULT false;
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "motivoBloqueio" TEXT;
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "antiPassbackEstado" TEXT DEFAULT 'FORA';
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "ultimoAcessoEm" TIMESTAMP(3);
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "ultimaPortaria" TEXT;
ALTER TABLE "Credencial" ADD COLUMN IF NOT EXISTS "criadoEm" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE "ControleAcessoLog" ADD COLUMN IF NOT EXISTS "resultado" TEXT DEFAULT 'LIBERADO';
ALTER TABLE "ControleAcessoLog" ADD COLUMN IF NOT EXISTS "motivo" TEXT;
ALTER TABLE "ControleAcessoLog" ADD COLUMN IF NOT EXISTS "fotoSnapshot" TEXT;
ALTER TABLE "ControleAcessoLog" ADD COLUMN IF NOT EXISTS "catracaId" TEXT;

CREATE TABLE IF NOT EXISTS "EventoCrachaConfig" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "eventoSlug" TEXT NOT NULL UNIQUE,
    "nomeEvento" TEXT NOT NULL,
    "edicao" TEXT NOT NULL,
    "local" TEXT NOT NULL,
    "cidadeUf" TEXT NOT NULL,
    "dataInicio" TIMESTAMP(3) NOT NULL,
    "dataFim" TIMESTAMP(3) NOT NULL,
    "corPrimaria" TEXT NOT NULL DEFAULT '#15803d',
    "corSecundaria" TEXT NOT NULL DEFAULT '#eab308',
    "logoUrl" TEXT,
    "formatoPadrao" TEXT NOT NULL DEFAULT 'A6_CORDAO',
    "regrasSeguranca" TEXT,
    "telefonesEmergencia" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "idx_credencial_evento" ON "Credencial"("eventoSlug");
CREATE INDEX IF NOT EXISTS "idx_credencial_categoria" ON "Credencial"("categoria");
CREATE INDEX IF NOT EXISTS "idx_credencial_documento" ON "Credencial"("documento");
CREATE INDEX IF NOT EXISTS "idx_acesso_resultado" ON "ControleAcessoLog"("resultado");
