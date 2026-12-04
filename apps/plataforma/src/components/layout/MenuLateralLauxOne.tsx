"use client";

import React, { useState, useEffect } from "react";

export type PerfilUsuario = "expositor" | "organizador" | "fornecedor" | "admin";

export interface ItemMenu {
  id: string;
  label: string;
  href: string;
  icone: string;
  badge?: {
    texto: string;
    tipo: "alerta" | "sucesso" | "info" | "neutro";
  };
  perfisPermitidos?: PerfilUsuario[];
}

export interface CategoriaMenu {
  id: string;
  titulo: string;
  itens: ItemMenu[];
}

export interface MenuLateralProps {
  rotaAtiva?: string;
  perfilAtual?: PerfilUsuario;
  nomeUsuario?: string;
  emailUsuario?: string;
  eventoAtivo?: string;
  aoMudarEvento?: (eventoId: string) => void;
  aoNavegar?: (href: string) => void;
  aoSair?: () => void;
}

export const CATEGORIAS_MENU_V3: CategoriaMenu[] = [
  {
    id: "financeiro_contratos",
    titulo: "Financeiro & Contratos",
    itens: [
      {
        id: "faturas",
        label: "Faturas & Boletos",
        href: "/financeiro/faturas",
        icone: "fatura",
        badge: { texto: "1 pendente", tipo: "alerta" },
        perfisPermitidos: ["expositor", "organizador", "admin"],
      },
      {
        id: "extrato",
        label: "Extrato & Recibos",
        href: "/financeiro/extrato",
        icone: "extrato",
        perfisPermitidos: ["expositor", "organizador", "fornecedor", "admin"],
      },
      {
        id: "contratos",
        label: "Contratos de Estande",
        href: "/contratos",
        icone: "contrato",
        badge: { texto: "Digital", tipo: "sucesso" },
        perfisPermitidos: ["expositor", "organizador", "admin"],
      },
      {
        id: "fiscal",
        label: "Quitação & NFS-e",
        href: "/financeiro/fiscal",
        icone: "fiscal",
        perfisPermitidos: ["expositor", "organizador", "admin"],
      },
    ],
  },
  {
    id: "meus_estandes",
    titulo: "Estandes & Montagem",
    itens: [
      {
        id: "estande_lxbr",
        label: "Estande Especial LX BR",
        href: "/projetos/lxbr-72m2",
        icone: "projeto3d",
        badge: { texto: "72m²", tipo: "info" },
        perfisPermitidos: ["expositor", "admin"],
      },
      {
        id: "vistorias",
        label: "Vistorias de Pavilhão",
        href: "/vistorias",
        icone: "vistoria",
        badge: { texto: "Checklist", tipo: "sucesso" },
        perfisPermitidos: ["expositor", "organizador", "fornecedor", "admin"],
      },
      {
        id: "reserva_modular",
        label: "Reserva Estande Fácil",
        href: "/estandefacil/modelos",
        icone: "modular",
        badge: { texto: "Modular", tipo: "alerta" },
        perfisPermitidos: ["expositor", "admin"],
      },
    ],
  },
  {
    id: "hubev_gestao",
    titulo: "Hub EV & Gestão",
    itens: [
      {
        id: "planta_comercial",
        label: "Planta Comercial Lotes",
        href: "/organizador/planta",
        icone: "planta",
        perfisPermitidos: ["organizador", "expositor", "admin"],
      },
      {
        id: "credenciamento",
        label: "Credenciamento QR",
        href: "/credenciamento",
        icone: "qrcode",
        badge: { texto: "4 Staff", tipo: "sucesso" },
        perfisPermitidos: ["expositor", "organizador", "admin"],
      },
      {
        id: "ordens_servico",
        label: "Ordens de Serviço (O.S.)",
        href: "/servicos/os",
        icone: "ferramenta",
        badge: { texto: "2 Abertas", tipo: "neutro" },
        perfisPermitidos: ["expositor", "fornecedor", "admin"],
      },
    ],
  },
  {
    id: "ultra_ia_cameras",
    titulo: "Ultra IA & Câmeras RTSP",
    itens: [
      {
        id: "multi_camera",
        label: "Multi-Camera Live View",
        href: "/ultra/cameras",
        icone: "camera",
        badge: { texto: "16 Canais", tipo: "sucesso" },
        perfisPermitidos: ["organizador", "admin", "fornecedor"],
      },
      {
        id: "deteccao_ia",
        label: "Detecção IA & EPIs (NR-12)",
        href: "/ultra/vision-ai",
        icone: "cerebro",
        badge: { texto: "YOLOv8", tipo: "alerta" },
        perfisPermitidos: ["organizador", "admin", "fornecedor"],
      },
      {
        id: "mapa_cameras",
        label: "Mapa de Câmeras (F.O.V.)",
        href: "/ultra/camera-map",
        icone: "planta",
        badge: { texto: "Planta", tipo: "neutro" },
        perfisPermitidos: ["organizador", "admin", "fornecedor"],
      },
    ],
  },
  {
    id: "analiticas_seguranca",
    titulo: "Analíticas & Segurança",
    itens: [
      {
        id: "analiticas_dashboard",
        label: "Painel de Analíticas IA",
        href: "/analiticas/dashboard",
        icone: "extrato",
        badge: { texto: "Real-time", tipo: "info" },
        perfisPermitidos: ["organizador", "admin"],
      },
      {
        id: "heatmap_circulacao",
        label: "Heatmap de Circulação",
        href: "/analiticas/heatmap",
        icone: "projeto3d",
        badge: { texto: "7 Dias", tipo: "alerta" },
        perfisPermitidos: ["organizador", "admin"],
      },
      {
        id: "ponto_biometrico",
        label: "PontoClick Ultra REP-P",
        href: "/ponto/biometria",
        icone: "qrcode",
        badge: { texto: "Portaria 671", tipo: "sucesso" },
        perfisPermitidos: ["expositor", "organizador", "fornecedor", "admin"],
      },
    ],
  },
  {
    id: "atendimento_conta",
    titulo: "Atendimento & Conta",
    itens: [
      {
        id: "agencia_ia",
        label: "Agência Laux IA",
        href: "/agencia-ia",
        icone: "cerebro",
        badge: { texto: "Claude 5.5", tipo: "sucesso" },
        perfisPermitidos: ["expositor", "organizador", "fornecedor", "admin"],
      },
      {
        id: "perfil_acesso",
        label: "Meu Acesso · Laux ID",
        href: "/perfil",
        icone: "seguranca",
        perfisPermitidos: ["expositor", "organizador", "fornecedor", "admin"],
      },
    ],
  },
];

function IconeRender({ tipo, className = "w-4 h-4" }: { tipo: string; className?: string }) {
  switch (tipo) {
    case "camera":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      );
    case "fatura":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2zM10 8.5a.5.5 0 11-1 0 .5.5 0 011 0zm5 5a.5.5 0 11-1 0 .5.5 0 011 0z" />
        </svg>
      );
    case "extrato":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    case "contrato":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      );
    case "fiscal":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      );
    case "projeto3d":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      );
    case "vistoria":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      );
    case "modular":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      );
    case "planta":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      );
    case "qrcode":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      );
    case "ferramenta":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    case "cerebro":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      );
    case "seguranca":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      );
    default:
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      );
  }
}

export default function MenuLateralLauxOneV3Leve({
  rotaAtiva = "/financeiro/faturas",
  perfilAtual = "expositor",
  nomeUsuario = "Rodrigo Gonçalves",
  emailUsuario = "rodrigo.goncalves@uisa.com.br",
  eventoAtivo = "safra",
  aoMudarEvento,
  aoNavegar,
  aoSair,
}: MenuLateralProps) {
  const [drawerAberto, setDrawerAberto] = useState(false);
  const [secoesAbertas, setSecoesAbertas] = useState<Record<string, boolean>>({
    financeiro_contratos: true,
    meus_estandes: true,
    hubev_gestao: true,
    atendimento_conta: true,
  });

  useEffect(() => {
    const escHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerAberto(false);
    };
    window.addEventListener("keydown", escHandler);
    return () => window.removeEventListener("keydown", escHandler);
  }, []);

  const alternarSecao = (catId: string) => {
    setSecoesAbertas((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const handleLinkClick = (href: string) => {
    setDrawerAberto(false);
    if (aoNavegar) aoNavegar(href);
    else window.location.href = href;
  };

  return (
    <>
      {/* 1. TOPO COMPACTO MOBILE (< 1024px) */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between bg-white border-b border-slate-200/80 px-4 py-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDrawerAberto(true)}
            aria-label="Abrir menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 active:scale-95 transition"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block leading-tight">
              Laux One
            </span>
            <span className="text-sm font-bold text-slate-900">Portal Corporativo</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 border border-emerald-200">
            {perfilAtual.toUpperCase()}
          </span>
        </div>
      </header>

      {/* 2. BACKDROP TRANSLÚCIDO SUAVE MOBILE */}
      {drawerAberto && (
        <div
          onClick={() => setDrawerAberto(false)}
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-slate-900/30 backdrop-blur-xs transition-opacity lg:hidden"
        />
      )}

      {/* 3. SIDEBAR LEVE BRANCA (DESKTOP FIXA & DRAWER MOBILE) */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-72 flex-col bg-white text-slate-800 border-r border-slate-200/80 shadow-xl lg:shadow-none transition-transform duration-300 ease-in-out lg:static lg:z-auto lg:translate-x-0 ${
          drawerAberto ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Cabeçalho da Sidebar */}
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 font-black text-white text-sm shadow-xs">
              LX
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold text-slate-900 tracking-tight">LAUX ONE</span>
                <span className="rounded bg-emerald-50 px-1.5 py-0.2 text-[9px] font-bold text-emerald-700 border border-emerald-200">
                  2027
                </span>
              </div>
              <p className="text-[10px] font-medium text-slate-400">LX BR · Estande Fácil · Hub EV</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDrawerAberto(false)}
            aria-label="Fechar menu"
            className="lg:hidden text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Seletor de Evento (Contextual) */}
        <div className="p-3 border-b border-slate-100 bg-slate-50/70">
          <label className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            <span>Evento Ativo</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> MT 2027
            </span>
          </label>
          <div className="relative">
            <select
              value={eventoAtivo}
              onChange={(e) => aoMudarEvento && aoMudarEvento(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 pr-8 shadow-2xs"
            >
              <option value="safra">🎪 Show Safra MT 2027</option>
              <option value="agrishow">🚜 Agrishow 2027</option>
              <option value="cotrijal">🌱 Expodireto Cotrijal 2027</option>
              <option value="bahia">🌾 Bahia Farm Show 2027</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Chip do Usuário Autenticado */}
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-800 text-xs border border-emerald-200">
            {nomeUsuario.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <p className="truncate text-xs font-bold text-slate-800">{nomeUsuario}</p>
              <span className="rounded bg-slate-100 px-1.5 py-0.2 text-[9px] font-bold text-slate-600 border border-slate-200">
                {perfilAtual.toUpperCase()}
              </span>
            </div>
            <p className="truncate text-[10px] text-slate-400">{emailUsuario}</p>
          </div>
        </div>

        {/* Navegação Categorizada Arejada */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5 text-xs" aria-label="Navegação Principal">
          {CATEGORIAS_MENU_V3.map((cat) => {
            const itensVisiveis = cat.itens.filter(
              (item) => !item.perfisPermitidos || item.perfisPermitidos.includes(perfilAtual)
            );
            if (itensVisiveis.length === 0) return null;

            const aberta = secoesAbertas[cat.id] ?? true;

            return (
              <div key={cat.id} className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => alternarSecao(cat.id)}
                  className="flex w-full items-center justify-between px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600 transition"
                >
                  <span>{cat.titulo}</span>
                  <svg
                    className={`h-2.5 w-2.5 transform transition-transform ${aberta ? "rotate-0" : "-rotate-90"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {aberta && (
                  <ul className="space-y-0.5 pt-0.5">
                    {itensVisiveis.map((item) => {
                      const ativo = rotaAtiva === item.href || rotaAtiva.startsWith(item.href);

                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleLinkClick(item.href)}
                            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs transition-all ${
                              ativo
                                ? "bg-emerald-50 text-emerald-800 font-bold border-r-3 border-emerald-600 shadow-2xs"
                                : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className={ativo ? "text-emerald-700" : "text-slate-400"}>
                                <IconeRender tipo={item.icone} className="h-4 w-4" />
                              </span>
                              <span className="truncate">{item.label}</span>
                            </div>

                            {item.badge && (
                              <span
                                className={`ml-2 shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                                  ativo
                                    ? "bg-emerald-100 text-emerald-800"
                                    : item.badge.tipo === "alerta"
                                    ? "bg-amber-100 text-amber-800"
                                    : item.badge.tipo === "sucesso"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : item.badge.tipo === "info"
                                    ? "bg-sky-50 text-sky-700"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                {item.badge.texto}
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {/* Rodapé da Sidebar */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/50 p-3.5 text-xs">
          <a
            href="https://wa.me/5511941633810"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-semibold text-emerald-700 hover:text-emerald-800 transition"
          >
            <svg className="h-4 w-4 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
            </svg>
            <span className="text-[11px]">Suporte Pavilhão</span>
          </a>

          {aoSair && (
            <button
              type="button"
              onClick={aoSair}
              className="text-xs text-slate-400 hover:text-rose-600 transition"
              title="Sair"
            >
              Sair
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
