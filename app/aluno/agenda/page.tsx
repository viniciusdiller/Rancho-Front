// app/aluno/agenda/page.tsx

"use client";

import { useState, useEffect, useCallback } from "react"; // Adicionado useCallback
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import Link from "next/link";
import { Trash2 } from "lucide-react"; // Ícone de lixo

type Booking = {
  id: string;
  startTime: string;
  lesson: {
    title: string;
  };
};

export default function AlunoAgendaPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCanceling, setIsCanceling] = useState<string | null>(null); // Estado para saber qual aula está a ser cancelada

  const fetchBookings = useCallback(async () => {
    setIsLoading(true);
    const response = await fetch("/api/aluno/bookings");
    if (response.ok) {
      const data = await response.json();
      setBookings(data);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/aluno/login");
    }
    if (status === "authenticated") {
      fetchBookings();
    }
  }, [status, router, fetchBookings]);

  // --- NOVA FUNÇÃO PARA CANCELAR ---
  const handleCancelBooking = async (bookingId: string) => {
    if (!confirm("Tem a certeza que deseja cancelar esta aula?")) {
      return;
    }
    setIsCanceling(bookingId); // Ativa o estado de loading para este botão específico
    try {
      const response = await fetch(
        `/api/aluno/bookings?bookingId=${bookingId}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Não foi possível cancelar a aula.");
      }
      // Se o cancelamento for bem-sucedido, atualiza a lista de aulas
      await fetchBookings();
    } catch (error) {
      console.error(error);
      alert((error as Error).message);
    } finally {
      setIsCanceling(null); // Desativa o estado de loading
    }
  };

  if (status === "loading" || !session) {
    return (
      <div className="container mx-auto p-8">
        <h1 className="text-3xl font-bold font-serif text-primary mb-6">
          Meus Agendamentos
        </h1>
        <Card>
          <CardHeader>
            <CardTitle>Próximas Aulas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/50">
      <div className="container mx-auto p-4 sm:p-8">
        {/* ... (o seu header continua igual) ... */}
        <Card>
          <CardHeader>
            <CardTitle>
              Olá, {session.user?.name || "Aluno(a)"}! Abaixo estão suas
              próximas aulas.
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : bookings.length > 0 ? (
              <ul className="space-y-4">
                {bookings.map((booking) => (
                  <li
                    key={booking.id}
                    className="border p-4 rounded-md flex justify-between items-center gap-4"
                  >
                    <div>
                      <p className="font-bold">{booking.lesson.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(
                          new Date(booking.startTime),
                          "eeee, dd 'de' MMMM 'às' HH:mm",
                          { locale: ptBR }
                        )}
                      </p>
                    </div>
                    {/* --- BOTÃO DE CANCELAR ADICIONADO AQUI --- */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCancelBooking(booking.id)}
                      disabled={isCanceling === booking.id}
                      className="hover:cursor-pointer" // Desativa o botão enquanto cancela
                    >
                      {isCanceling === booking.id ? (
                        <span className="animate-spin">...</span> // Um spinner simples
                      ) : (
                        <Trash2 className="h-4 w-4 text-destructive" />
                      )}
                      <span className="sr-only">Cancelar Aula</span>
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  Você ainda não tem aulas futuras agendadas.
                </p>
                <Button asChild>
                  <Link href="/#booking">Agendar Nova Aula</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
