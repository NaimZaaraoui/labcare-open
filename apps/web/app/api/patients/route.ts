import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/patients - List all patients
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const gender = searchParams.get('gender');

    const where: any = {
      isActive: true,
    };

    // Search filter
    if (search) {
      where.OR = [
        { firstName: { contains: search } },
        { lastName: { contains: search } },
        { fileNumber: { contains: search } },
        { phone: { contains: search } },
      ];
    }

    // Gender filter
    if (gender && gender !== 'all') {
      where.gender = gender;
    }

    const patients = await db.patient.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { analyzes: true },
        },
      },
    });

    return NextResponse.json(patients);
  } catch (error) {
    console.error('Error fetching patients:', error);
    return NextResponse.json(
      { error: 'Failed to fetch patients' },
      { status: 500 }
    );
  }
}

// POST /api/patients - Create a new patient
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Generate file number
    const lastPatient = await db.patient.findFirst({
      orderBy: { id: 'desc' },
      select: { id: true },
    });
    const nextId = (lastPatient?.id || 0) + 1;
    const year = new Date().getFullYear();
    const fileNumber = `P-${year}-${String(nextId).padStart(3, '0')}`;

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

    const patient = await db.patient.create({
      data: {
        fileNumber,
        firstName: body.firstName,
        lastName: body.lastName,
        birthDate: body.birthDate ? new Date(body.birthDate) : null,
        age,
        gender: body.gender,
        phone: body.phone || null,
        emergencyPhone: body.emergencyPhone || null,
        address: body.address || null,
        city: body.city || null,
        email: body.email || null,
        notes: body.notes || null,
      },
      include: {
        _count: {
          select: { analyzes: true },
        },
      },
    });

    return NextResponse.json(patient, { status: 201 });
  } catch (error) {
    console.error('Error creating patient:', error);
    return NextResponse.json(
      { error: 'Failed to create patient' },
      { status: 500 }
    );
  }
}
