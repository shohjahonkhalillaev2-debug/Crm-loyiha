import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateCreatorDto {
  @ApiProperty({ example: 'Temur Adhamov' })
  @IsString()
  @IsNotEmpty()
  fullname: string;

  @ApiProperty({ example: '+998997943027' })
  @IsPhoneNumber('UZ')
  phone: string;

  @ApiPropertyOptional({ example: 'Temur@gmail.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ example: 'Temur1234' })
  @IsString()
  @MinLength(6)
  password: string;
}
