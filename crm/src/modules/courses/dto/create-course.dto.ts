import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  branch_id: number;

  @ApiProperty({ example: 'Full stack' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 4 })
  @IsInt()
  @Min(1)
  duration_hours: number;

  @ApiProperty({ example: 7 })
  @IsInt()
  @Min(1)
  duration_month: number;

  @ApiProperty({ example: 2400000 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 'NestJS' })
  @IsString()
  @IsNotEmpty()
  description: string;
}
