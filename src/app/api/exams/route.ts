import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { s3Client, BUCKET_NAME } from "@/lib/s3";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { v4 as uuidv4 } from "uuid";

export async function GET() {
  try {
    const exams = await prisma.exam.findMany({
      include: {
        patient: {
          select: {
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return NextResponse.json(exams);
  } catch (error) {
    console.error("Error fetching exams:", error);
    return NextResponse.json(
      { message: "Error al obtener exámenes" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const patientId = formData.get("patientId") as string;

    if (!file || !title || !patientId) {
      return NextResponse.json(
        { message: "Faltan datos requeridos (archivo, título, paciente)" },
        { status: 400 }
      );
    }

    // 1. Upload to Wasabi S3
    const buffer = Buffer.from(await file.arrayBuffer());
    const fileExtension = file.name.split(".").pop();
    const fileName = `${uuidv4()}.${fileExtension}`;
    const key = `exams/${patientId}/${fileName}`;

    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: buffer,
      ContentType: file.type,
      ACL: "public-read", // Adjust based on your privacy needs (usually private + presigned URLs is better, but for simplicity...)
    });

    await s3Client.send(command);

    // Construct the public URL (assuming public access or handling presigned URLs later)
    // For Wasabi: https://s3.wasabisys.com/<bucket>/<key>
    const endpoint = process.env.WASABI_ENDPOINT || "https://s3.wasabisys.com";
    // Remove 'https://' to append bucket cleanly if needed, or just construct standard S3 URL
    // Standard S3 path style: endpoint/bucket/key
    const fileUrl = `${endpoint}/${BUCKET_NAME}/${key}`;

    // 2. Save metadata to Database
    const exam = await prisma.exam.create({
      data: {
        title,
        description,
        fileUrl,
        patientId,
      },
    });

    return NextResponse.json(exam, { status: 201 });
  } catch (error) {
    console.error("Error uploading exam:", error);
    return NextResponse.json(
      { message: "Error al subir el examen" },
      { status: 500 }
    );
  }
}
