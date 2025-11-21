import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VendorService {
  constructor(private prisma: PrismaService) {}

  async createVendor(data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    description?: string;
  }) {
    // Check if vendor already exists
    const existing = await this.prisma.vendor.findUnique({
      where: { email: data.email },
    });

    if (existing) {
      throw new Error('Vendor with this email already exists');
    }

    // In production, hash the password with bcrypt
    // For demo purposes, storing plain text (NOT RECOMMENDED)
    const vendor = await this.prisma.vendor.create({
      data: {
        name: data.name,
        email: data.email,
        password: data.password, // Should be hashed!
        phone: data.phone,
        description: data.description,
      },
    });

    return vendor;
  }

  async validateVendor(email: string, password: string) {
    const vendor = await this.prisma.vendor.findUnique({
      where: { email },
    });

    if (!vendor || vendor.password !== password) {
      throw new Error('Invalid credentials');
    }

    return vendor;
  }

  async getVendorById(id: number) {
    const vendor = await this.prisma.vendor.findUnique({
      where: { id },
      include: {
        cars: true,
      },
    });

    if (!vendor) {
      throw new Error('Vendor not found');
    }

    // Don't return password
    const { password, ...vendorData } = vendor;
    return vendorData;
  }

  async getVendorCars(vendorId: number) {
    const cars = await this.prisma.car.findMany({
      where: { vendorId },
    });

    return cars;
  }

  async addCarForVendor(
    vendorId: number,
    carData: {
      name: string;
      brand: string;
      dailyRate: number;
      type: string;
      transmission: string;
      fuel: string;
      hasAC: boolean;
    },
  ) {
    // Verify vendor exists
    const vendor = await this.prisma.vendor.findUnique({
      where: { id: vendorId },
    });

    if (!vendor) {
      throw new Error('Vendor not found');
    }

    const car = await this.prisma.car.create({
      data: {
        ...carData,
        vendorId,
      },
    });

    return car;
  }
}
