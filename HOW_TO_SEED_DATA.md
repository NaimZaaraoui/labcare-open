# 🌱 How to Seed Patient Data

Great news! The seed file already contains **8 realistic patients** with complete data including:
- Personal information (name, age, gender, birthDate)
- Contact details (phone, email, address, city)
- File numbers (P-2024-001 through P-2024-008)
- Mix of ages (from 9 years old to 69 years old)
- Both male and female patients
- Tunisian names and cities

## How to Add the Data

### Option 1: Run Seed Immediately (Easiest)

```bash
cd /home/naim/labcare-open/packages/database
npm run db:seed
```

This will:
1. Load all 8 patients into the database
2. Create users and test catalogs
3. Create sample analyses and results
4. Setup quality control data
5. Configure inventory items

### Option 2: Seed During Migration (Automatic)

The seed script can run automatically during migration by updating `prisma.config.ts`:

```typescript
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx seed.ts'  // ← Add this line
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
})
```

Then migrations will automatically seed data:
```bash
npm run db:migrate
```

## Sample Patients Added

| File # | Name | Age | Gender | City | Phone |
|--------|------|-----|--------|------|-------|
| P-2024-001 | Ahmed Ben Salem | 46 | Male | Tunis | +216 98 123 456 |
| P-2024-002 | Fatima Mansour | 32 | Female | Sfax | +216 22 456 789 |
| P-2024-003 | Mohamed Trabelsi | 59 | Male | Sousse | +216 54 789 012 |
| P-2024-004 | Sara Ben Ali | 28 | Female | Tunis | +216 25 345 678 |
| P-2024-005 | Karim Bouaziz | 52 | Male | Bizerte | +216 93 234 567 |
| P-2024-006 | Nour Hammami | 36 | Female | Gabès | +216 28 111 222 |
| P-2024-007 | Youssef Chaabane | 69 | Male | Monastir | +216 97 333 444 |
| P-2024-008 | Amira Khelifi | 9 | Female | Nabeul | +216 24 555 666 |

## Verify the Data

After seeding, check in Prisma Studio:

```bash
cd /home/naim/labcare-open/packages/database
npx prisma studio
```

Or query via API:
```bash
curl http://localhost:3000/api/patients
```

You should see JSON response with all 8 patients!

## Adding More Patients

Edit `/packages/database/seed.ts` and add more objects to the `patients` array:

```typescript
const patients = await prisma.patient.createMany({
  data: [
    // ... existing patients ...
    {
      fileNumber: 'P-2024-009',
      firstName: 'Your Name',
      lastName: 'Your Last Name',
      birthDate: new Date('1990-01-01'),
      age: 34,
      gender: 'MALE',
      phone: '+216 XX XXX XXX',
      city: 'Your City',
    },
  ]
});
```

Then run:
```bash
npm run db:seed
```

## What Also Gets Seeded

The seed file includes:
- ✅ **6 Users** (Admin, Lab Manager, Validator, Technicians, Receptionist)
- ✅ **8 Patients** (with complete data)
- ✅ **30 Test Catalog Entries** (CBC, Glucose, Creatinine, etc.)
- ✅ **10 Control Lots** (QC materials)
- ✅ **Sample Analyses** (linked to patients)
- ✅ **Sample Results** (with test values)
- ✅ **Quality Control Data** (Levey-Jennings)
- ✅ **Inventory Items** (Reagents, Consumables)
- ✅ **Stock Movements** (In/Out tracking)

## Troubleshooting

### Error: "Module not found"
Make sure you're in the correct directory:
```bash
cd /home/naim/labcare-open/packages/database
```

### Error: "Connection refused"
Check MySQL is running:
```bash
mysql -u laborantin -p -h localhost
```

### Want to Reset and Reseed?
```bash
# Delete all data
npm run db:migrate reset

# This will reseed automatically if configured
```

You're all set! Run `npm run db:seed` to populate your database. 🎉
