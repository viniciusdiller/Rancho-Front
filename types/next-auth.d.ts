// types/next-auth.d.ts

import "next-auth";
import "next-auth/jwt";

// Aumentamos o tipo padrão do 'User' do NextAuth
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string; // Adicionamos a nossa 'role'
    } & DefaultSession["user"];
  }

  interface User {
    role: string; // Adicionamos a 'role' aqui também
  }
}

// Aumentamos o tipo padrão do JWT
declare module "next-auth/jwt" {
  interface JWT {
    role: string; // Adicionamos a 'role' ao token
  }
}
