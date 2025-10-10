// app/api/auth/[...nextauth]/route.ts

import NextAuth, { type AuthOptions } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "@/lib/prisma";
import type { Adapter } from "next-auth/adapters";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prisma) as Adapter,
  pages: {
    signIn: "/admin/login", // Diz ao NextAuth para usar a sua página de login
  },
  providers: [
    // Provedor 1: Para o Administrador (continua igual)
    CredentialsProvider({
      id: "admin-credentials", // ID único para o login do admin
      name: "Admin Login",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (
          credentials?.email === process.env.ADMIN_EMAIL &&
          credentials?.password === process.env.ADMIN_PASSWORD
        ) {
          const user = await prisma.user.findUnique({
            where: { email: process.env.ADMIN_EMAIL },
          });
          if (user && user.role === "ADMIN") {
            return user;
          }
        }
        return null;
      },
    }),

    // --- NOVO PROVEDOR 2: Para os Alunos ---
    CredentialsProvider({
      id: "phone-login", // ID único para o login do aluno
      name: "Student Login",
      credentials: {
        phone: { label: "Telefone", type: "tel" },
      },
      async authorize(credentials) {
        if (!credentials?.phone) {
          return null;
        }

        // Procura por um utilizador com o número de telefone fornecido
        const user = await prisma.user.findUnique({
          where: { phone: credentials.phone },
        });

        // Se encontrar o utilizador (e ele for um CLIENT), o login é bem-sucedido
        if (user && user.role === "CLIENT") {
          return user;
        }

        // Se não encontrar, retorna null
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id; // Adiciona o ID do utilizador ao token
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string; // Adiciona o ID à sessão
        session.user.role = token.role as string;
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
