// app/api/auth/[...nextauth]/route.ts

import NextAuth, { type AuthOptions } from "next-auth"; // 1. Importar o tipo AuthOptions
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "@/lib/prisma";
import type { Adapter } from "next-auth/adapters";
import CredentialsProvider from "next-auth/providers/credentials";

// 2. Adicionar a anotação de tipo ao nosso objeto de configuração
export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prisma) as Adapter,
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // --- ADICIONE ESTES LOGS PARA DEPURAR ---
        console.log("--- TENTATIVA DE LOGIN ---");
        console.log("Recebido do formulário:", credentials);
        console.log("Esperado do .env (Email):", process.env.ADMIN_EMAIL);
        console.log("Esperado do .env (Senha):", process.env.ADMIN_PASSWORD);
        // ------------------------------------

        if (
          credentials?.email === process.env.ADMIN_EMAIL &&
          credentials?.password === process.env.ADMIN_PASSWORD
        ) {
          console.log("SUCESSO: Credenciais correspondem!");
          const user = await prisma.user.findUnique({
            where: { email: process.env.ADMIN_EMAIL },
          });

          if (user && user.role === "ADMIN") {
            return user;
          }
        }

        console.log("FALHA: Credenciais não correspondem.");
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt", // Agora o TypeScript entende que isto é uma SessionStrategy
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role;
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
