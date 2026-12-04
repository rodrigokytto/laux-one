"use client";

import React, { useState } from "react";
import MenuLateralLauxOneV3Leve, { PerfilUsuario } from "./MenuLateralLauxOne_v3_leve";

interface LayoutPortalLauxV3Props {
  children: React.ReactNode;
  rotaAtivaPadrao?: string;
  perfilPadrao?: PerfilUsuario;
  nomeUsuarioPadrao?: string;
  emailUsuarioPadrao?: string;
}

export default function LayoutPortalLauxV3Leve({
  children,
  rotaAtivaPadrao = "/financeiro/faturas",
  perfilPadrao = "expositor",
  nomeUsuarioPadrao = "Rodrigo Gonçalves",
  emailUsuarioPadrao = "rodrigo.goncalves@uisa.com.br",
}: LayoutPortalLauxV3Props) {
  const [rotaAtiva, setRotaAtiva] = useState(rotaAtivaPadrao);
  const [perfil, setPerfil] = useState<PerfilUsuario>(perfilPadrao);
  const [evento, setEvento] = useState("safra");

  const handleNavegar = (href: string) => {
    setRotaAtiva(href);
    console.log("Navegando para:", href);
  };

  const handleSair = () => {
    console.log("Logout acionado");
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f8fafc] font-sans antialiased text-slate-800">
      {/* 1. SIDEBAR LEVE BRANCA NO DESKTOP & DRAWER NO MOBILE */}
      <MenuLateralLauxOneV3Leve
        rotaAtiva={rotaAtiva}
        perfilAtual={perfil}
        nomeUsuario={nomeUsuarioPadrao}
        emailUsuario={emailUsuarioPadrao}
        eventoAtivo={evento}
        aoMudarEvento={(ev) => setEvento(ev)}
        aoNavegar={handleNavegar}
        aoSair={handleSair}
      />

      {/* 2. ÁREA DE CONTEÚDO PRINCIPAL (LEVE, ESPAÇOSA E AREJADA) */}
      <div className="flex flex-1 flex-col overflow-y-auto">
        
        {/* Topbar Superior Global Limpa */}
        <header className="hidden lg:flex h-16 items-center justify-between border-b border-slate-200/80 bg-white px-8 shadow-2xs sticky top-0 z-30">
          
          {/* Breadcrumbs & Título */}
          <div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
              <span>Laux One</span>
              <span class="text-slate-300">/</span>
              <span className="text-slate-600 capitalize">{perfil}</span>
            </div>
            <h1 className="text-base font-bold text-slate-900 leading-none mt-0.5">Painel Corporativo</h1>
          </div>

          {/* Busca Rápida ⌘K */}
          <div className="flex items-center max-w-sm w-full mx-6">
            <div className="relative w-full">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Buscar estande, fatura, ART ou O.S. (Ctrl+K)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-10 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition shadow-2xs"
              />
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded bg-slate-200/80 px-1.5 py-0.2 text-[10px] font-semibold text-slate-600 border border-slate-300">
                ⌘K
              </kbd>
            </div>
          </div>

          {/* Ações, Alternador de Perfil e Status */}
          <div className="flex items-center gap-3">
            
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs">
              {(["expositor", "organizador", "admin"] as PerfilUsuario[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPerfil(p)}
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold capitalize transition ${
                    perfil === p
                      ? "bg-white text-emerald-800 font-bold shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Notificações */}
            <button
              type="button"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
              title="Alertas ativos"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-amber-500" />
            </button>

            {/* Chip Cloud Run GCP */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>GCP São Paulo</span>
            </div>

          </div>
        </header>

        {/* Área de Conteúdo */}
        <main className="flex-1 p-4 lg:p-8">{children}</main>

      </div>
    </div>
  );
}
