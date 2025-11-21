import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Car } from '@prisma/client';

@Injectable()
export class CarsService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Car[]> {
    return this.prisma.car.findMany();
  }

  async findOne(id: number): Promise<Car | null> {
    return this.prisma.car.findUnique({
      where: { id },
    });
  }

  async create(data: {
    name: string;
    brand: string;
    dailyRate: number;
    imageUrl?: string;
    available?: boolean;
  }): Promise<Car> {
    return this.prisma.car.create({
      data,
    });
  }
}
