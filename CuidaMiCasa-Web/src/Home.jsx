import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Home() {
  return (
    <div className="min-h-screen bg-yellow-200 p-6 font-sans">
      <header className="text-center mb-10">
        <img src="/logo.png" alt="CuidaMiCasa logo" className="mx-auto w-32" />
        <h1 className="text-3xl font-bold text-gray-800 mt-4">CuidaMiCasa</h1>
        <p className="text-lg text-gray-700 max-w-xl mx-auto mt-2">
          Tu hogar en buenas manos. Programa tu revisión o mantenimiento con solo un clic.
        </p>
      </header>

      <main className="max-w-xl mx-auto">
        <div className="bg-white shadow-xl rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Reserva tu servicio gratuito
          </h2>
          <form className="space-y-4">
            <Input placeholder="Nombre completo" required />
            <Input placeholder="Dirección" required />
            <Input placeholder="Correo electrónico" type="email" required />
            <Input placeholder="Número de WhatsApp" type="tel" required />
            <Textarea placeholder="¿Qué servicio necesitas?" required />
            <Input type="datetime-local" required />
            <Button type="submit" className="w-full bg-blue-900 text-white">
              Reservar
            </Button>
          </form>
        </div>

        <div className="mt-10">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Métodos de Pago
          </h3>
          <p className="text-gray-700 mb-2">
            Una vez aprobada tu solicitud, recibirás un correo con el enlace de pago o QR.
          </p>
          <div className="bg-white rounded-xl shadow p-4">
            <h4 className="font-semibold text-gray-800 mb-2">
              Yape / Plin (número: 908698713)
            </h4>
            <img src="/yape-qr.png" alt="QR Yape" className="w-40 mx-auto" />
            <p className="text-sm text-gray-600 text-center mt-2">
              También puedes yapear desde Plin al mismo número. Recuerda subir el comprobante.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}