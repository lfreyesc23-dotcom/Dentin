import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { sendEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }

    const { examId, method } = await req.json();

    const exam = await prisma.exam.findUnique({
      where: { id: examId },
      include: { patient: true },
    });

    if (!exam) {
      return NextResponse.json({ message: "Examen no encontrado" }, { status: 404 });
    }

    if (method === "email") {
      if (!exam.patient.email) {
        return NextResponse.json(
          { message: "El paciente no tiene email registrado" },
          { status: 400 }
        );
      }

      // Send Email
      await sendEmail(
        exam.patient.email,
        `Nuevo Examen Disponible: ${exam.title}`,
        `
        <div style="font-family: sans-serif; color: #333;">
          <h1>Hola ${exam.patient.name},</h1>
          <p>Tu centro dental ha compartido un nuevo examen contigo.</p>
          <p><strong>${exam.title}</strong></p>
          <p>${exam.description || ""}</p>
          <br>
          <a href="${exam.fileUrl}" style="background-color: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
            Ver Examen
          </a>
          <p style="margin-top: 20px; font-size: 12px; color: #666;">
            Si el botón no funciona, copia y pega este enlace: ${exam.fileUrl}
          </p>
        </div>
        `
      );

      return NextResponse.json({ message: "Correo enviado exitosamente" });
    } else if (method === "whatsapp") {
      // For server-side simulation, we just log it.
      // In the frontend, we will actually open the link.
      console.log(`Simulating WhatsApp send to ${exam.patient.phone}: ${exam.fileUrl}`);
      return NextResponse.json({ message: "Enlace de WhatsApp generado" });
    }

    return NextResponse.json({ message: "Método no soportado" }, { status: 400 });
  } catch (error) {
    console.error("Error sharing exam:", error);
    return NextResponse.json(
      { message: "Error al compartir el examen" },
      { status: 500 }
    );
  }
}
