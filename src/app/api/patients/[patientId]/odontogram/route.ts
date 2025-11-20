import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ patientId: string }> }
) {
  try {
    const { patientId } = await params;
    const teeth = await prisma.toothCondition.findMany({
      where: { patientId },
    });
    return NextResponse.json(teeth);
  } catch (error) {
    return NextResponse.json(
      { error: "Error fetching odontogram" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ patientId: string }> }
) {
  try {
    const { patientId } = await params;
    const body = await request.json();
    const { toothNumber, condition, notes } = body;

    const tooth = await prisma.toothCondition.upsert({
      where: {
        patientId_toothNumber: {
          patientId,
          toothNumber,
        },
      },
      update: { condition, notes },
      create: {
        patientId,
        toothNumber,
        condition,
        notes,
      },
    });

    return NextResponse.json(tooth);
  } catch (error) {
    return NextResponse.json(
      { error: "Error updating tooth" },
      { status: 500 }
    );
  }
}
