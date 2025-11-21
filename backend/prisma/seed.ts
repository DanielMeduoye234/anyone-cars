import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const cars = [
    // Sedans
    {
      name: 'Camry 2023',
      brand: 'Toyota',
      dailyRate: 35,
      type: 'Sedan',
      transmission: 'Automat',
      fuel: 'PB 95',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop',
    },
    {
      name: 'Accord 2024',
      brand: 'Honda',
      dailyRate: 38,
      type: 'Sedan',
      transmission: 'Automat',
      fuel: 'PB 95',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=600&fit=crop',
    },
    {
      name: 'C-Class',
      brand: 'Mercedes',
      dailyRate: 55,
      type: 'Sedan',
      transmission: 'Automat',
      fuel: 'PB 95',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
    },
    // SUVs
    {
      name: 'RAV4 2023',
      brand: 'Toyota',
      dailyRate: 45,
      type: 'Suv',
      transmission: 'Automat',
      fuel: 'PB 95',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=600&fit=crop',
    },
    {
      name: 'CR-V',
      brand: 'Honda',
      dailyRate: 42,
      type: 'Suv',
      transmission: 'Automat',
      fuel: 'PB 95',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
    },
    {
      name: 'GLE',
      brand: 'Mercedes',
      dailyRate: 65,
      type: 'Suv',
      transmission: 'Automat',
      fuel: 'Diesel',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&h=600&fit=crop',
    },
    // Cabriolets
    {
      name: 'Mustang Convertible',
      brand: 'Ford',
      dailyRate: 70,
      type: 'Cabriolet',
      transmission: 'Automat',
      fuel: 'PB 95',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1584345604476-8ec5f5c3b9e7?w=800&h=600&fit=crop',
    },
    {
      name: 'SL Roadster',
      brand: 'Mercedes',
      dailyRate: 85,
      type: 'Cabriolet',
      transmission: 'Automat',
      fuel: 'PB 95',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
    },
    // Pickups
    {
      name: 'F-150',
      brand: 'Ford',
      dailyRate: 50,
      type: 'Pickup',
      transmission: 'Automat',
      fuel: 'Diesel',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop',
    },
    {
      name: 'Silverado',
      brand: 'Chevrolet',
      dailyRate: 48,
      type: 'Pickup',
      transmission: 'Automat',
      fuel: 'Diesel',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=800&h=600&fit=crop',
    },
    // Minivans
    {
      name: 'Odyssey',
      brand: 'Honda',
      dailyRate: 40,
      type: 'Minivan',
      transmission: 'Automat',
      fuel: 'PB 95',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=800&h=600&fit=crop',
    },
    {
      name: 'Sienna',
      brand: 'Toyota',
      dailyRate: 42,
      type: 'Minivan',
      transmission: 'Automat',
      fuel: 'PB 95',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=800&h=600&fit=crop',
    },
    // Luxury/Premium
    {
      name: '911 Carrera',
      brand: 'Porsche',
      dailyRate: 95,
      type: 'Cabriolet',
      transmission: 'Automat',
      fuel: 'PB 95',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
    },
    {
      name: 'Model 3',
      brand: 'Tesla',
      dailyRate: 60,
      type: 'Sedan',
      transmission: 'Automat',
      fuel: 'Electric',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop',
    },
    {
      name: 'X5',
      brand: 'BMW',
      dailyRate: 68,
      type: 'Suv',
      transmission: 'Automat',
      fuel: 'Diesel',
      hasAC: true,
      imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
    },
  ];

  for (const car of cars) {
    await prisma.car.create({
      data: car,
    });
  }

  console.log('Seeding completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
