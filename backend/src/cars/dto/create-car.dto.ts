import { ApiProperty } from '@nestjs/swagger';

export class CreateCarDto {
  @ApiProperty({ example: 'Corolla', description: 'The name of the car' })
  name: string;

  @ApiProperty({ example: 'Toyota', description: 'The brand of the car' })
  brand: string;

  @ApiProperty({ example: 50.0, description: 'Daily rental rate' })
  dailyRate: number;

  @ApiProperty({
    example: 'https://example.com/car.jpg',
    description: 'URL of the car image',
    required: false,
  })
  imageUrl?: string;

  @ApiProperty({
    example: true,
    description: 'Is the car available for rent?',
    required: false,
    default: true,
  })
  available?: boolean;
}
