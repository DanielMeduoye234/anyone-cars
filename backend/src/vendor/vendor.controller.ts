import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { VendorService } from './vendor.service';

@Controller('api/vendors')
export class VendorController {
  constructor(private readonly vendorService: VendorService) {}

  @Post('signup')
  async signup(
    @Body()
    body: {
      name: string;
      email: string;
      password: string;
      phone?: string;
      description?: string;
    },
  ) {
    try {
      const vendor = await this.vendorService.createVendor(body);
      return {
        success: true,
        vendor: {
          id: vendor.id,
          name: vendor.name,
          email: vendor.email,
          phone: vendor.phone,
          description: vendor.description,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create vendor',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    try {
      const vendor = await this.vendorService.validateVendor(
        body.email,
        body.password,
      );
      return {
        success: true,
        vendor: {
          id: vendor.id,
          name: vendor.name,
          email: vendor.email,
          phone: vendor.phone,
          description: vendor.description,
        },
      };
    } catch (error) {
      throw new HttpException(
        'Invalid credentials',
        HttpStatus.UNAUTHORIZED,
      );
    }
  }

  @Get(':id')
  async getVendor(@Param('id') id: string) {
    try {
      const vendor = await this.vendorService.getVendorById(parseInt(id));
      return vendor;
    } catch (error) {
      throw new HttpException('Vendor not found', HttpStatus.NOT_FOUND);
    }
  }

  @Get(':id/cars')
  async getVendorCars(@Param('id') id: string) {
    try {
      const cars = await this.vendorService.getVendorCars(parseInt(id));
      return cars;
    } catch (error) {
      throw new HttpException(
        'Failed to fetch vendor cars',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post(':id/cars')
  async addCar(
    @Param('id') id: string,
    @Body()
    body: {
      name: string;
      brand: string;
      dailyRate: number;
      type: string;
      transmission: string;
      fuel: string;
      hasAC: boolean;
    },
  ) {
    try {
      const car = await this.vendorService.addCarForVendor(parseInt(id), body);
      return {
        success: true,
        car,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to add car',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
