import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/patients/:id - Get single patient
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const patientId = parseInt(id, 10);

    if (isNaN(patientId)) {
      return NextResponse.json(
        { error: 'Invalid patient ID' },
        { status: 400 }
      );
    }

    const patient = await db.patient.findUnique({
      where: { id: patientId },
      include: {
        analyzes: {
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: {
            results: true,
          },
        },
        _count: {
          select: { analyzes: true },
        },
      },
    });

    if (!patient) {
      return NextResponse.json(
        { error: 'Patient not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(patient);
  } catch (error) {
    console.error('Error fetching patient:', error);
    return NextResponse.json(
      { error: 'Failed to fetch patient' },
      { status: 500 }
    );
  }
}

// PUT /api/patients/:id - Update patient
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const patientId = parseInt(id, 10);
    const body = await request.json();

    if (isNaN(patientId)) {
      return NextResponse.json(
        { error: 'Invalid patient ID' },
        { status: 400 }
      );
    }

    // Calculate age from birthDate if provided
    let age = body.age;
    if (body.birthDate && !age) {
      const birthDate = new Date(body.birthDate);
      const today = new Date();
      age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
    }

    const patient = await db.patient.update({
      where: { id: patientId },
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        birthDate: body.birthDate ? new Date(body.birthDate) : undefined,
        age,
        gender: body.gender,
        phone: body.phone,
        emergencyPhone: body.emergencyPhone,
        address: body.address,
        city: body.city,
        email: body.email,
        notes: body.notes,
        isActive: body.isActive,
      },
      include: {
        _count: {
          select: { analyzes: true },
        },
      },
    });

    return NextResponse.json(patient);
  } catch (error) {
    console.error('Error updating patient:', error);
    return NextResponse.json(
      { error: 'Failed to update patient' },
      { status: 500 }
    );
  }
}

// DELETE /api/patients/:id - Soft delete patient
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const patientId = parseInt(id, 10);

    if (isNaN(patientId)) {
      return NextResponse.json(
        { error: 'Invalid patient ID' },
        { status: 400 }
      );
    }

    // Soft delete - just mark as inactive
    await db.patient.update({
      where: { id: patientId },
      data: { isActive: false },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting patient:', error);
    return NextResponse.json(
      { error: 'Failed to delete patient' },
      { status: 500 }
    );
  }
}
