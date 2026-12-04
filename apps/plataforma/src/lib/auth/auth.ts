import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { PrismaClient } from "@laux-one/db";

const prisma = new PrismaClient();

// Credenciais homologadas para validação rápida sem atrito
const USUARIOS_HOMOLOGACAO: Record<string, { nome: string; role: string; senha: string; empresa: string }> = {
  "rodrigo.goncalves@uisa.com.br": {
    nome: "Rodrigo Gonçalves",
    role: "SUPER_ADMIN",
    senha: process.env.ADMIN_PASSWORD || "#231215Verdao0102",
    empresa: "UISA / Grupo Laux Brasil"
  },
  "rodrigo.goncalves@kytto.com.br": {
    nome: "Rodrigo Gonçalves",
    role: "SUPER_ADMIN",
    senha: "#080581Verdao",
    empresa: "Kytto / Grupo Laux Brasil"
  },
  "admin@lauxbrasil.com.br": {
    nome: "Administrador Master",
    role: "SUPER_ADMIN",
    senha: process.env.ADMIN_PASSWORD || "#231215Verdao0102",
    empresa: "Grupo Laux Brasil"
  },
  "expositor@lauxbrasil.com.br": {
    nome: "Expositor Safra 2027",
    role: "EXPOSITOR",
    senha: "Laux@Safra2027",
    empresa: "AgroShow Participações Ltda"
  },
  "organizador@lauxbrasil.com.br": {
    nome: "Organização Pavilhão MT",
    role: "ORGANIZADOR",
    senha: "HubEV@Safra2027",
    empresa: "Hub EV Gestão de Feiras"
  }
};

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers: [
    // 1. Login com Google OAuth 2.0 (Mantido o existente)
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID || "",
      clientSecret: process.env.AUTH_GOOGLE_SECRET || ""
    }),
    // 2. Login com Usuário e Senha (NOVO - Para validação e acesso sem atrito)
    CredentialsProvider({
      name: "Usuário e Senha (Laux ID)",
      credentials: {
        email: { label: "E-mail", type: "email", placeholder: "seu@email.com.br" },
        password: { label: "Senha", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const emailLower = (credentials.email as string).toLowerCase().trim();
        const senhaInformada = credentials.password as string;

        // Verifica na base de homologação/validação
        const usuarioValido = USUARIOS_HOMOLOGACAO[emailLower];
        if (usuarioValido && usuarioValido.senha === senhaInformada) {
          // Busca ou cria no banco de dados
          const user = await prisma.user.upsert({
            where: { email: emailLower },
            update: {
              role: usuarioValido.role as any,
              name: usuarioValido.nome,
              empresa: usuarioValido.empresa
            },
            create: {
              email: emailLower,
              name: usuarioValido.nome,
              role: usuarioValido.role as any,
              empresa: usuarioValido.empresa
            }
          });

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
          };
        }

        // Caso tente outra conta com a senha mestre de contingência
        const senhaMestre = process.env.ADMIN_PASSWORD || "LauxOne@2027#MT";
        if (senhaInformada === senhaMestre && (emailLower.endsWith("@uisa.com.br") || emailLower.endsWith("@lauxbrasil.com.br") || emailLower.endsWith("@kytto.com.br"))) {
          const user = await prisma.user.upsert({
            where: { email: emailLower },
            update: { role: "ADMIN" },
            create: {
              email: emailLower,
              name: emailLower.split("@")[0].replace(".", " "),
              role: "ADMIN",
              empresa: "Grupo Laux Brasil"
            }
          });
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
          };
        }

        return null;
      }
    })
  ],
  pages: {
    signIn: "/entrar"
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    }
  }
});
