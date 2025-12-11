import { PrismaClient } from "@prisma/client";
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...\n');

  // ==========================================
  // 1. USERS
  // ==========================================
  console.log('👤 Creating users...');
  
  const hashedPassword = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@labcare.tn',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'System',
      role: 'ADMIN',
      phone: '+216 71 123 456',
    }
  });

  const labManager = await prisma.user.create({
    data: {
      email: 'sarah.johnson@labcare.tn',
      password: hashedPassword,
      firstName: 'Sarah',
      lastName: 'Johnson',
      role: 'LAB_MANAGER',
      phone: '+216 22 456 789',
    }
  });

  const validator = await prisma.user.create({
    data: {
      email: 'mohamed.said@labcare.tn',
      password: hashedPassword,
      firstName: 'Mohamed',
      lastName: 'Said',
      role: 'VALIDATOR',
      phone: '+216 98 111 222',
    }
  });

  const technician1 = await prisma.user.create({
    data: {
      email: 'ahmed.ali@labcare.tn',
      password: hashedPassword,
      firstName: 'Ahmed',
      lastName: 'Ali',
      role: 'TECHNICIAN',
      phone: '+216 55 333 444',
    }
  });

  const technician2 = await prisma.user.create({
    data: {
      email: 'fatima.trabelsi@labcare.tn',
      password: hashedPassword,
      firstName: 'Fatima',
      lastName: 'Trabelsi',
      role: 'TECHNICIAN',
      phone: '+216 29 555 666',
    }
  });

  const receptionist = await prisma.user.create({
    data: {
      email: 'rim.bouaziz@labcare.tn',
      password: hashedPassword,
      firstName: 'Rim',
      lastName: 'Bouaziz',
      role: 'RECEPTIONIST',
      phone: '+216 50 777 888',
    }
  });

  console.log(`   ✓ Created ${6} users\n`);

  // ==========================================
  // 2. PATIENTS
  // ==========================================
  console.log('🏥 Creating patients...');

  const patients = await prisma.patient.createMany({
    data: [
      {
        fileNumber: 'P-2024-001',
        firstName: 'Ahmed',
        lastName: 'Ben Salem',
        birthDate: new Date('1978-05-15'),
        age: 46,
        gender: 'MALE',
        phone: '+216 98 123 456',
        address: '15 Rue de la Liberté',
        city: 'Tunis',
        email: 'ahmed.bensalem@email.com',
      },
      {
        fileNumber: 'P-2024-002',
        firstName: 'Fatima',
        lastName: 'Mansour',
        birthDate: new Date('1992-08-22'),
        age: 32,
        gender: 'FEMALE',
        phone: '+216 22 456 789',
        address: '8 Avenue Bourguiba',
        city: 'Sfax',
        email: 'fatima.mansour@email.com',
      },
      {
        fileNumber: 'P-2024-003',
        firstName: 'Mohamed',
        lastName: 'Trabelsi',
        birthDate: new Date('1965-03-10'),
        age: 59,
        gender: 'MALE',
        phone: '+216 54 789 012',
        address: '22 Rue de France',
        city: 'Sousse',
      },
      {
        fileNumber: 'P-2024-004',
        firstName: 'Sara',
        lastName: 'Ben Ali',
        birthDate: new Date('1996-11-03'),
        age: 28,
        gender: 'FEMALE',
        phone: '+216 25 345 678',
        address: '5 Rue de Madrid',
        city: 'Tunis',
      },
      {
        fileNumber: 'P-2024-005',
        firstName: 'Karim',
        lastName: 'Bouaziz',
        birthDate: new Date('1972-07-18'),
        age: 52,
        gender: 'MALE',
        phone: '+216 93 234 567',
        address: '12 Avenue de la République',
        city: 'Bizerte',
      },
      {
        fileNumber: 'P-2024-006',
        firstName: 'Nour',
        lastName: 'Hammami',
        birthDate: new Date('1988-01-25'),
        age: 36,
        gender: 'FEMALE',
        phone: '+216 28 111 222',
        city: 'Gabès',
      },
      {
        fileNumber: 'P-2024-007',
        firstName: 'Youssef',
        lastName: 'Chaabane',
        birthDate: new Date('1955-09-12'),
        age: 69,
        gender: 'MALE',
        phone: '+216 97 333 444',
        city: 'Monastir',
      },
      {
        fileNumber: 'P-2024-008',
        firstName: 'Amira',
        lastName: 'Khelifi',
        birthDate: new Date('2015-04-08'),
        age: 9,
        gender: 'FEMALE',
        phone: '+216 24 555 666',
        emergencyPhone: '+216 98 555 666',
        city: 'Nabeul',
        notes: 'Pediatric patient - parent: Sami Khelifi',
      },
    ]
  });

  console.log(`   ✓ Created 8 patients\n`);

  // ==========================================
  // 3. TEST CATALOG
  // ==========================================
  console.log('🔬 Creating test catalog...');

  const tests = await prisma.testCatalog.createMany({
    data: [
      // Hematology
      {
        code: 'CBC',
        name: 'Complete Blood Count',
        nameAr: 'تعداد الدم الكامل',
        nameFr: 'Numération Formule Sanguine',
        category: 'HEMATOLOGY',
        unit: 'multiple',
        price: 25.0,
        turnaroundTime: 60,
        requiresQC: true,
      },
      {
        code: 'WBC',
        name: 'White Blood Cells',
        nameAr: 'خلايا الدم البيضاء',
        nameFr: 'Globules Blancs',
        category: 'HEMATOLOGY',
        unit: '10³/µL',
        minMale: 4.0, maxMale: 11.0,
        minFemale: 4.0, maxFemale: 11.0,
        minChild: 5.0, maxChild: 13.0,
        price: 10.0,
        requiresQC: true,
      },
      {
        code: 'RBC',
        name: 'Red Blood Cells',
        nameAr: 'خلايا الدم الحمراء',
        nameFr: 'Globules Rouges',
        category: 'HEMATOLOGY',
        unit: '10⁶/µL',
        minMale: 4.5, maxMale: 5.9,
        minFemale: 4.0, maxFemale: 5.2,
        minChild: 4.0, maxChild: 5.5,
        price: 10.0,
        requiresQC: true,
      },
      {
        code: 'HGB',
        name: 'Hemoglobin',
        nameAr: 'الهيموغلوبين',
        nameFr: 'Hémoglobine',
        category: 'HEMATOLOGY',
        unit: 'g/dL',
        minMale: 13.5, maxMale: 17.5,
        minFemale: 12.0, maxFemale: 16.0,
        minChild: 11.5, maxChild: 15.5,
        price: 10.0,
        requiresQC: true,
      },
      {
        code: 'PLT',
        name: 'Platelets',
        nameAr: 'الصفائح الدموية',
        nameFr: 'Plaquettes',
        category: 'HEMATOLOGY',
        unit: '10³/µL',
        minMale: 150, maxMale: 400,
        minFemale: 150, maxFemale: 400,
        minChild: 150, maxChild: 450,
        price: 10.0,
        requiresQC: true,
      },
      {
        code: 'ESR',
        name: 'Erythrocyte Sedimentation Rate',
        nameAr: 'سرعة الترسب',
        nameFr: 'Vitesse de Sédimentation',
        category: 'HEMATOLOGY',
        unit: 'mm/h',
        minMale: 0, maxMale: 15,
        minFemale: 0, maxFemale: 20,
        price: 8.0,
      },
      // Biochemistry
      {
        code: 'GLU',
        name: 'Glucose (Fasting)',
        nameAr: 'الجلوكوز',
        nameFr: 'Glycémie à Jeun',
        category: 'BIOCHEMISTRY',
        unit: 'mg/dL',
        minMale: 70, maxMale: 100,
        minFemale: 70, maxFemale: 100,
        minChild: 60, maxChild: 100,
        price: 12.0,
        turnaroundTime: 30,
        requiresQC: true,
      },
      {
        code: 'HBA1C',
        name: 'Glycated Hemoglobin',
        nameAr: 'الهيموغلوبين السكري',
        nameFr: 'Hémoglobine Glyquée',
        category: 'BIOCHEMISTRY',
        unit: '%',
        minMale: 4.0, maxMale: 5.6,
        minFemale: 4.0, maxFemale: 5.6,
        price: 45.0,
        turnaroundTime: 120,
        requiresQC: true,
      },
      {
        code: 'CREA',
        name: 'Creatinine',
        nameAr: 'الكرياتينين',
        nameFr: 'Créatinine',
        category: 'BIOCHEMISTRY',
        unit: 'mg/dL',
        minMale: 0.7, maxMale: 1.3,
        minFemale: 0.6, maxFemale: 1.1,
        price: 12.0,
        requiresQC: true,
      },
      {
        code: 'UREA',
        name: 'Urea',
        nameAr: 'اليوريا',
        nameFr: 'Urée',
        category: 'BIOCHEMISTRY',
        unit: 'mg/dL',
        minMale: 17, maxMale: 43,
        minFemale: 17, maxFemale: 43,
        price: 12.0,
        requiresQC: true,
      },
      {
        code: 'UA',
        name: 'Uric Acid',
        nameAr: 'حمض اليوريك',
        nameFr: 'Acide Urique',
        category: 'BIOCHEMISTRY',
        unit: 'mg/dL',
        minMale: 3.4, maxMale: 7.0,
        minFemale: 2.4, maxFemale: 6.0,
        price: 12.0,
      },
      {
        code: 'CHOL',
        name: 'Total Cholesterol',
        nameAr: 'الكوليسترول الكلي',
        nameFr: 'Cholestérol Total',
        category: 'BIOCHEMISTRY',
        unit: 'mg/dL',
        minMale: 0, maxMale: 200,
        minFemale: 0, maxFemale: 200,
        price: 15.0,
        requiresQC: true,
      },
      {
        code: 'HDL',
        name: 'HDL Cholesterol',
        nameAr: 'الكوليسترول الجيد',
        nameFr: 'HDL Cholestérol',
        category: 'BIOCHEMISTRY',
        unit: 'mg/dL',
        minMale: 40, maxMale: 200,
        minFemale: 50, maxFemale: 200,
        price: 15.0,
      },
      {
        code: 'LDL',
        name: 'LDL Cholesterol',
        nameAr: 'الكوليسترول الضار',
        nameFr: 'LDL Cholestérol',
        category: 'BIOCHEMISTRY',
        unit: 'mg/dL',
        minMale: 0, maxMale: 100,
        minFemale: 0, maxFemale: 100,
        price: 15.0,
      },
      {
        code: 'TG',
        name: 'Triglycerides',
        nameAr: 'الدهون الثلاثية',
        nameFr: 'Triglycérides',
        category: 'BIOCHEMISTRY',
        unit: 'mg/dL',
        minMale: 0, maxMale: 150,
        minFemale: 0, maxFemale: 150,
        price: 15.0,
        requiresQC: true,
      },
      {
        code: 'AST',
        name: 'AST (SGOT)',
        nameAr: 'إنزيم الكبد AST',
        nameFr: 'Transaminase ASAT',
        category: 'BIOCHEMISTRY',
        unit: 'U/L',
        minMale: 5, maxMale: 40,
        minFemale: 5, maxFemale: 32,
        price: 12.0,
      },
      {
        code: 'ALT',
        name: 'ALT (SGPT)',
        nameAr: 'إنزيم الكبد ALT',
        nameFr: 'Transaminase ALAT',
        category: 'BIOCHEMISTRY',
        unit: 'U/L',
        minMale: 7, maxMale: 56,
        minFemale: 7, maxFemale: 45,
        price: 12.0,
      },
      // Serology
      {
        code: 'CRP',
        name: 'C-Reactive Protein',
        nameAr: 'البروتين التفاعلي',
        nameFr: 'Protéine C-Réactive',
        category: 'IMMUNOLOGY',
        unit: 'mg/L',
        minMale: 0, maxMale: 5,
        minFemale: 0, maxFemale: 5,
        price: 25.0,
      },
      {
        code: 'RF',
        name: 'Rheumatoid Factor',
        nameAr: 'عامل الروماتويد',
        nameFr: 'Facteur Rhumatoïde',
        category: 'IMMUNOLOGY',
        unit: 'IU/mL',
        minMale: 0, maxMale: 14,
        minFemale: 0, maxFemale: 14,
        price: 25.0,
      },
      // Hormones
      {
        code: 'TSH',
        name: 'Thyroid Stimulating Hormone',
        nameAr: 'هرمون الغدة الدرقية',
        nameFr: 'TSH',
        category: 'HORMONES',
        unit: 'mIU/L',
        minMale: 0.4, maxMale: 4.0,
        minFemale: 0.4, maxFemale: 4.0,
        price: 35.0,
        turnaroundTime: 180,
      },
      {
        code: 'T4',
        name: 'Free T4',
        nameAr: 'هرمون T4',
        nameFr: 'T4 Libre',
        category: 'HORMONES',
        unit: 'ng/dL',
        minMale: 0.8, maxMale: 1.8,
        minFemale: 0.8, maxFemale: 1.8,
        price: 35.0,
      },
    ]
  });

  console.log(`   ✓ Created 22 tests\n`);

  // ==========================================
  // 4. REAGENTS & CONSUMABLES
  // ==========================================
  console.log('📦 Creating inventory items...');

  await prisma.reagent.createMany({
    data: [
      {
        code: 'REG-001',
        name: 'CBC Reagent Kit',
        reference: 'SYSMEX-CBC-500',
        supplier: 'Sysmex Tunisia',
        lotNumber: 'LOT-2024-456',
        expiryDate: new Date('2025-06-15'),
        currentStock: 15,
        minimumStock: 20,
        unit: 'TEST',
        unitPrice: 2.5,
        location: 'Refrigerator A - Shelf 2',
      },
      {
        code: 'REG-002',
        name: 'Glucose Reagent',
        reference: 'BIO-GLU-1000',
        supplier: 'BioMérieux Tunisia',
        lotNumber: 'LOT-2024-123',
        expiryDate: new Date('2025-08-20'),
        currentStock: 250,
        minimumStock: 100,
        unit: 'TEST',
        unitPrice: 0.8,
        location: 'Refrigerator A - Shelf 3',
      },
      {
        code: 'REG-003',
        name: 'Creatinine Reagent',
        reference: 'BIO-CREA-500',
        supplier: 'BioMérieux Tunisia',
        lotNumber: 'LOT-2024-234',
        expiryDate: new Date('2025-05-10'),
        currentStock: 180,
        minimumStock: 100,
        unit: 'TEST',
        unitPrice: 0.9,
        location: 'Refrigerator A - Shelf 3',
      },
      {
        code: 'REG-004',
        name: 'Urea Reagent',
        reference: 'BIO-UREA-500',
        supplier: 'BioMérieux Tunisia',
        lotNumber: 'LOT-2024-345',
        expiryDate: new Date('2025-07-01'),
        currentStock: 200,
        minimumStock: 100,
        unit: 'TEST',
        unitPrice: 0.85,
        location: 'Refrigerator A - Shelf 3',
      },
      {
        code: 'REG-005',
        name: 'Cholesterol Reagent',
        reference: 'BIO-CHOL-500',
        supplier: 'BioMérieux Tunisia',
        lotNumber: 'LOT-2024-456',
        expiryDate: new Date('2025-09-15'),
        currentStock: 120,
        minimumStock: 80,
        unit: 'TEST',
        unitPrice: 1.2,
        location: 'Refrigerator A - Shelf 4',
      },
      {
        code: 'REG-006',
        name: 'Triglycerides Reagent',
        reference: 'BIO-TG-500',
        supplier: 'BioMérieux Tunisia',
        lotNumber: 'LOT-2024-567',
        expiryDate: new Date('2025-10-01'),
        currentStock: 90,
        minimumStock: 80,
        unit: 'TEST',
        unitPrice: 1.1,
        location: 'Refrigerator A - Shelf 4',
      },
    ]
  });

  await prisma.consumable.createMany({
    data: [
      {
        code: 'CONS-001',
        name: 'EDTA Blood Collection Tubes (Purple)',
        category: 'TUBES',
        currentStock: 45,
        minimumStock: 100,
        unit: 'PIECE',
        unitPrice: 0.25,
      },
      {
        code: 'CONS-002',
        name: 'Plain Blood Collection Tubes (Red)',
        category: 'TUBES',
        currentStock: 120,
        minimumStock: 100,
        unit: 'PIECE',
        unitPrice: 0.20,
      },
      {
        code: 'CONS-003',
        name: 'Lithium Heparin Tubes (Green)',
        category: 'TUBES',
        currentStock: 80,
        minimumStock: 50,
        unit: 'PIECE',
        unitPrice: 0.30,
      },
      {
        code: 'CONS-004',
        name: 'Latex Gloves (Medium)',
        category: 'GLOVES',
        currentStock: 2,
        minimumStock: 5,
        unit: 'BOX',
        unitPrice: 12.0,
      },
      {
        code: 'CONS-005',
        name: 'Latex Gloves (Large)',
        category: 'GLOVES',
        currentStock: 3,
        minimumStock: 5,
        unit: 'BOX',
        unitPrice: 12.0,
      },
      {
        code: 'CONS-006',
        name: 'Alcohol Swabs',
        category: 'DISINFECTANT',
        currentStock: 8,
        minimumStock: 10,
        unit: 'BOX',
        unitPrice: 5.5,
      },
      {
        code: 'CONS-007',
        name: 'Butterfly Needles (21G)',
        category: 'NEEDLES',
        currentStock: 150,
        minimumStock: 100,
        unit: 'PIECE',
        unitPrice: 0.45,
      },
      {
        code: 'CONS-008',
        name: 'Vacutainer Holders',
        category: 'NEEDLES',
        currentStock: 25,
        minimumStock: 20,
        unit: 'PIECE',
        unitPrice: 1.5,
      },
    ]
  });

  console.log(`   ✓ Created 6 reagents and 8 consumables\n`);

  // ==========================================
  // 5. CONTROL LOTS (for QC)
  // ==========================================
  console.log('🎯 Creating control lots...');

  // Get test IDs
  const glucoseTest = await prisma.testCatalog.findUnique({ where: { code: 'GLU' } });
  const creatinineTest = await prisma.testCatalog.findUnique({ where: { code: 'CREA' } });
  const cholesterolTest = await prisma.testCatalog.findUnique({ where: { code: 'CHOL' } });
  const tgTest = await prisma.testCatalog.findUnique({ where: { code: 'TG' } });

  if (glucoseTest && creatinineTest && cholesterolTest && tgTest) {
    await prisma.controlLot.createMany({
      data: [
        {
          lotNumber: 'QC-GLU-L2-2024',
          testId: glucoseTest.id,
          level: 'LEVEL_2',
          targetValue: 100.0,
          standardDev: 3.0,
          openedDate: new Date('2024-11-01'),
          expiryDate: new Date('2025-01-31'),
          isActive: true,
        },
        {
          lotNumber: 'QC-CREA-L2-2024',
          testId: creatinineTest.id,
          level: 'LEVEL_2',
          targetValue: 1.2,
          standardDev: 0.08,
          openedDate: new Date('2024-10-15'),
          expiryDate: new Date('2025-02-15'),
          isActive: true,
        },
        {
          lotNumber: 'QC-CHOL-L2-2024',
          testId: cholesterolTest.id,
          level: 'LEVEL_2',
          targetValue: 180.0,
          standardDev: 8.0,
          openedDate: new Date('2024-11-10'),
          expiryDate: new Date('2025-03-10'),
          isActive: true,
        },
        {
          lotNumber: 'QC-TG-L2-2024',
          testId: tgTest.id,
          level: 'LEVEL_2',
          targetValue: 120.0,
          standardDev: 6.0,
          openedDate: new Date('2024-11-20'),
          expiryDate: new Date('2025-03-20'),
          isActive: true,
        },
      ]
    });
    console.log(`   ✓ Created 4 control lots\n`);
  }

  // ==========================================
  // 6. SAMPLE ANALYSES
  // ==========================================
  console.log('📋 Creating sample analyses...');

  const patient1 = await prisma.patient.findUnique({ where: { fileNumber: 'P-2024-001' } });
  const patient2 = await prisma.patient.findUnique({ where: { fileNumber: 'P-2024-002' } });
  const patient3 = await prisma.patient.findUnique({ where: { fileNumber: 'P-2024-003' } });

  if (patient1 && patient2 && patient3 && glucoseTest && creatinineTest) {
    // Create analyses
    const analysis1 = await prisma.analysis.create({
      data: {
        orderNumber: 'ORD-2024-00001',
        patientId: patient1.id,
        technicianId: technician1.id,
        status: 'VALIDATED',
        isUrgent: false,
        receivedDate: new Date('2024-12-05T09:30:00'),
        performedDate: new Date('2024-12-05T10:15:00'),
        validatedDate: new Date('2024-12-05T11:00:00'),
        prescribingDoctor: 'Dr. Khalil Mansour',
      }
    });

    const analysis2 = await prisma.analysis.create({
      data: {
        orderNumber: 'ORD-2024-00002',
        patientId: patient2.id,
        technicianId: technician1.id,
        status: 'COMPLETED',
        isUrgent: true,
        receivedDate: new Date('2024-12-06T08:00:00'),
        performedDate: new Date('2024-12-06T08:45:00'),
        prescribingDoctor: 'Dr. Sonia Ben Ahmed',
      }
    });

    const analysis3 = await prisma.analysis.create({
      data: {
        orderNumber: 'ORD-2024-00003',
        patientId: patient3.id,
        status: 'PENDING',
        isUrgent: false,
        receivedDate: new Date('2024-12-06T14:30:00'),
        prescribingDoctor: 'Dr. Mohamed Gharbi',
      }
    });

    // Create results for analysis 1
    await prisma.result.createMany({
      data: [
        {
          analysisId: analysis1.id,
          testId: glucoseTest.id,
          value: '95',
          numericValue: 95,
          unit: 'mg/dL',
          referenceMin: 70,
          referenceMax: 100,
          interpretation: 'NORMAL',
          technicianId: technician1.id,
          validatorId: validator.id,
          validatedAt: new Date('2024-12-05T11:00:00'),
        },
        {
          analysisId: analysis1.id,
          testId: creatinineTest.id,
          value: '1.1',
          numericValue: 1.1,
          unit: 'mg/dL',
          referenceMin: 0.7,
          referenceMax: 1.3,
          interpretation: 'NORMAL',
          technicianId: technician1.id,
          validatorId: validator.id,
          validatedAt: new Date('2024-12-05T11:00:00'),
        },
      ]
    });

    // Create results for analysis 2
    await prisma.result.createMany({
      data: [
        {
          analysisId: analysis2.id,
          testId: glucoseTest.id,
          value: '145',
          numericValue: 145,
          unit: 'mg/dL',
          referenceMin: 70,
          referenceMax: 100,
          interpretation: 'HIGH',
          technicianId: technician1.id,
          comment: 'Elevated glucose - recommend fasting glucose retest',
        },
      ]
    });

    console.log(`   ✓ Created 3 analyses with results\n`);
  }

  // ==========================================
  // 7. SETTINGS
  // ==========================================
  console.log('⚙️ Creating settings...');

  await prisma.setting.createMany({
    data: [
      { key: 'LAB_NAME', value: 'Laboratoire CSSB Tunis', category: 'LAB_INFO' },
      { key: 'LAB_ADDRESS', value: 'Centre de Santé de Sidi Bou Ali, Gouvernorat de Sousse', category: 'LAB_INFO' },
      { key: 'LAB_PHONE', value: '+216 73 123 456', category: 'LAB_INFO' },
      { key: 'LAB_EMAIL', value: 'contact@cssb-lab.tn', category: 'LAB_INFO' },
      { key: 'DEFAULT_LANGUAGE', value: 'fr', category: 'GENERAL' },
      { key: 'CURRENCY', value: 'TND', category: 'GENERAL' },
      { key: 'QC_FREQUENCY_HOURS', value: '8', category: 'QC' },
      { key: 'AUTO_VALIDATE_NORMAL', value: 'false', category: 'QC' },
    ]
  });

  console.log(`   ✓ Created 8 settings\n`);

  // ==========================================
  // Done!
  // ==========================================
  console.log('✅ Database seeding completed successfully!\n');
  console.log('📊 Summary:');
  console.log('   - 6 Users (admin, manager, validator, 2 technicians, receptionist)');
  console.log('   - 8 Patients');
  console.log('   - 22 Tests in catalog');
  console.log('   - 6 Reagents + 8 Consumables');
  console.log('   - 4 QC Control Lots');
  console.log('   - 3 Sample Analyses');
  console.log('   - 8 System Settings');
  console.log('\n🔐 Default password for all users: password123');
  console.log('📧 Admin login: admin@labcare.tn');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());