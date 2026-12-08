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
import { Gender } from '../../../generated/prisma/enums.js';

export class CreateTeacherDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  branch_id: number;

  @ApiProperty({ example: 'Abduhoshim Sultonqulov' })
  @IsString()
  @IsNotEmpty()
  fullname: string;

  @ApiProperty({ example: '+998997892029' })
  @IsPhoneNumber('UZ')
  phone: string;

  @ApiProperty({ example: 'Abduhoshim@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'teacher1234' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: '1998-10-10' })
  @IsDateString()
  birthDate: string;

  @ApiProperty({ enum: Gender, example: Gender.MALE })
  @IsEnum(Gender)
  gender: Gender;

  @ApiPropertyOptional({ example: 'https://example.com/teacher.jpg' })
  @IsOptional()
  @IsString()
  photo?: string;
}
