import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
  MinLength,
} from 'class-validator';
import { Roles } from '../../../generated/prisma/enums.js';

export class CreateStaffDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  branch_id: number;

  @ApiProperty({ example: 'Olimjon olimov' })
  @IsString()
  @IsNotEmpty()
  fullname: string;

  @ApiProperty({ enum: Roles, example: Roles.admin })
  @IsEnum(Roles)
  role: Roles;

  @ApiProperty({ example: '+998997893027' })
  @IsPhoneNumber('UZ')
  phone: string;

  @ApiProperty({ example: 'olim@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '2002-10-28' })
  @IsDateString()
  birthDate: string;

  @ApiProperty({ example: 'olim1234' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiPropertyOptional({ example: 'https://example.com/photo.jpg' })
  @IsOptional()
  @IsString()
  photo?: string;
}
