"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";

export default function PaginaEntrar() {
  const [email, setEmail] = useState("rodrigo.goncalves@uisa.com.br");
  const [password, setPassword] = useState("#231215Verdao0102");
  const [abaLogin, setAbaLogin] = useState<"senha" | "google" | "link">("senha");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCarregando(true);
    setErro(null);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: true,
        callbackUrl: "/"
      });
      if (res?.error) {
        setErro("Credenciais inválidas. Verifique o e-mail e a senha informados.");
      }
    } catch (err) {
      setErro("Falha de autenticação. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  };

  const preencherPerfil = (tipo: "admin_uisa" | "admin_kytto" | "expositor" | "organizador") => {
    if (tipo === "admin_uisa") {
      setEmail("rodrigo.goncalves@uisa.com.br");
      setPassword("#231215Verdao0102");
    } else if (tipo === "admin_kytto") {
      setEmail("rodrigo.goncalves@kytto.com.br");
      setPassword("#080581Verdao");
    } else if (tipo === "expositor") {
      setEmail("expositor@lauxbrasil.com.br");
      setPassword("Laux@Safra2027");
    } else {
      setEmail("organizador@lauxbrasil.com.br");
      setPassword("HubEV@Safra2027");
    }
  };

  return (
    <main className="min-h-screen bg-[#f8fafc] flex flex-col justify-center items-center p-4 selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Card Central de Login */}
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/90 shadow-xl p-8 space-y-6">
        
        {/* Identidade Visual */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white font-black text-xl shadow-xs mx-auto">
            LX
          </div>
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">LAUX ONE</h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">2027</span>
          </div>
          <p className="text-xs text-slate-400">LX BR · Estande Fácil · Hub EV</p>
        </div>

        {/* Alerta de Contas de Homologação */}
        <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-200 text-xs space-y-2">
          <div className="flex items-center justify-between font-bold text-emerald-800 text-[11px]">
            <span>🔑 ACESSO RÁPIDO DE VALIDAÇÃO</span>
            <span className="text-[10px] bg-emerald-200/60 px-1.5 py-0.5 rounded">GCP Prod</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => preencherPerfil("admin_uisa")}
              className="py-1 px-1.5 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 text-[10px] font-semibold text-emerald-900 transition text-left"
            >
              👑 Rodrigo (UISA Admin)
            </button>
            <button
              type="button"
              onClick={() => preencherPerfil("admin_kytto")}
              className="py-1 px-1.5 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 text-[10px] font-semibold text-emerald-900 transition text-left"
            >
              ⚡ Rodrigo (Kytto Admin)
            </button>
            <button
              type="button"
              onClick={() => preencherPerfil("expositor")}
              className="py-1 px-1.5 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 text-[10px] font-semibold text-emerald-900 transition text-left"
            >
              🎪 Expositor (Safra 72m²)
            </button>
            <button
              type="button"
              onClick={() => preencherPerfil("organizador")}
              className="py-1 px-1.5 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 text-[10px] font-semibold text-emerald-900 transition text-left"
            >
              🗺️ Organizador (Hub EV)
            </button>
          </div>
        </div>

        {/* Abas de Método de Login */}
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => setAbaLogin("senha")}
            className={`flex-1 py-1.5 rounded-lg transition ${abaLogin === "senha" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-500 hover:text-slate-800"}`}
          >
            Com Senha
          </button>
          <button
            type="button"
            onClick={() => setAbaLogin("google")}
            className={`flex-1 py-1.5 rounded-lg transition ${abaLogin === "google" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-500 hover:text-slate-800"}`}
          >
            Google
          </button>
          <button
            type="button"
            onClick={() => setAbaLogin("link")}
            className={`flex-1 py-1.5 rounded-lg transition ${abaLogin === "link" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-500 hover:text-slate-800"}`}
          >
            Magic Link
          </button>
        </div>

        {erro && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
            {erro}
          </div>
        )}

        {/* Formulário com Senha */}
        {abaLogin === "senha" && (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                E-mail Corporativo
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Senha de Acesso
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={carregando}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-2"
            >
              {carregando ? "Autenticando..." : "Entrar no Portal Laux One"}
            </button>
          </form>
        )}

        {/* Login com Google */}
        {abaLogin === "google" && (
          <div className="space-y-3">
            <p className="text-xs text-slate-500 text-center">
              Login homologado para usuários de teste OAuth 2.0 (Google Workspace UISA / Kytto).
            </p>
            <button
              type="button"
              onClick={() => signIn("google", { callbackUrl: "/" })}
              className="w-full py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 shadow-2xs transition"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-4 h-4" />
              Continuar com o Google
            </button>
          </div>
        )}

        {/* Magic Link */}
        {abaLogin === "link" && (
          <div className="space-y-3">
            <p className="text-xs text-slate-500">
              Informe seu e-mail para receber um link de acesso direto sem senha.
            </p>
            <input
              type="email"
              placeholder="seu@email.com.br"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none"
            />
            <button
              type="button"
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition"
            >
              Enviar Link de Acesso
            </button>
          </div>
        )}

        <div className="pt-2 border-t border-slate-100 text-center">
          <p className="text-[10px] text-slate-400">
            Ambiente Seguro · Google Cloud Platform (`laux-one-prod` São Paulo)
          </p>
        </div>

      </div>

    </main>
  );
}
