// app/aluno/agenda/page.tsx

"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import Link from "next/link";
import { Trash2, CalendarX, LogOut, Loader2, ArrowLeft } from "lucide-react"; // Novos ícones
import { useToast } from "@/components/ui/use-toast"; // 1. Importar o useToast
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"; // 2. Importar o AlertDialog

type Booking = {
  id: string;
  startTime: string;
  lesson: {
    title: string;
  };
};

export default function AlunoAgendaPage() {
  const { toast } = useToast(); // 3. Iniciar o hook
  const { data: session, status } = useSession();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCanceling, setIsCanceling] = useState<string | null>(null);

  // Estados para o diálogo de confirmação
  const [cancelAlertIsOpen, setCancelAlertIsOpen] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState<string | null>(null);

  const fetchBookings = useCallback(async () => {
    setIsLoading(true);
    const response = await fetch("/api/aluno/bookings");
    if (response.ok) {
      const data = await response.json();
      setBookings(data);
    } else {
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Não foi possível carregar os seus agendamentos.",
      });
    }
    setIsLoading(false);
  }, [toast]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/aluno/login");
    }
    if (status === "authenticated") {
      fetchBookings();
    }
  }, [status, router, fetchBookings]);

  // 4. ATUALIZAR A FUNÇÃO DE CANCELAMENTO
  const handleCancelBooking = async () => {
    if (!bookingToCancel) return;

    setIsCanceling(bookingToCancel);
    try {
      const response = await fetch(
        `/api/aluno/bookings?bookingId=${bookingToCancel}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Não foi possível cancelar a aula.");
      }
      toast({ title: "Sucesso", description: "A sua aula foi cancelada." });
      await fetchBookings(); // Atualiza a lista
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: (error as Error).message,
      });
    } finally {
      setIsCanceling(null);
      setCancelAlertIsOpen(false);
      setBookingToCancel(null);
    }
  };

  // Função para abrir o diálogo de confirmação
  const openCancelConfirmation = (bookingId: string) => {
    setBookingToCancel(bookingId);
    setCancelAlertIsOpen(true);
  };

  if (status === "loading" || isLoading) {
    // Skeleton mais detalhado
    return (
      <div className="min-h-screen bg-muted/30">
        <div className="container mx-auto p-4 sm:p-8 max-w-4xl">
          <header className="mb-8 flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-9 w-64" />
              <Skeleton className="h-5 w-48" />
            </div>
            <Skeleton className="h-10 w-20" />
          </header>
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Suas Próximas Aulas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto p-4 sm:p-8 max-w-4xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-serif text-primary">
              Meus Agendamentos
            </h1>
            <p className="text-muted-foreground">
              Olá, {session?.user?.name || "Aluno(a)"}.
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => signOut({ callbackUrl: "/" })}>
              <LogOut className="h-4 w-4 mr-2" />
              Sair
            </Button>
          </div>
        </header>

        <Card className="shadow-md animate-in fade-in-50">
          <CardHeader>
            <CardTitle>Suas Próximas Aulas</CardTitle>
          </CardHeader>
          <CardContent>
            {bookings.length > 0 ? (
              <ul className="divide-y">
                {bookings.map((booking) => (
                  <li
                    key={booking.id}
                    className="py-4 flex justify-between items-center gap-4"
                  >
                    <div>
                      <p className="font-bold text-lg text-primary">
                        {booking.lesson.title}
                      </p>
                      <p className="text-sm text-muted-foreground capitalize">
                        {format(
                          new Date(booking.startTime),
                          "eeee, dd 'de' MMMM 'de' yyyy 'às' HH:mm",
                          { locale: ptBR }
                        )}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openCancelConfirmation(booking.id)}
                      disabled={isCanceling === booking.id}
                      aria-label="Cancelar Aula"
                    >
                      {isCanceling === booking.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4 text-destructive" />
                      )}
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-12 flex flex-col items-center gap-4">
                <CalendarX className="h-12 w-12 text-muted-foreground/50" />
                <p className="text-muted-foreground">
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

      {/* DIÁLOGO DE CONFIRMAÇÃO PARA CANCELAR */}
      <AlertDialog open={cancelAlertIsOpen} onOpenChange={setCancelAlertIsOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Tem a certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. A sua vaga nesta aula será
              libertada.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Manter Aula</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancelBooking}
              className={buttonVariants({ variant: "destructive" })}
            >
              {isCanceling ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Confirmar Cancelamento
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
