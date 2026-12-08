import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  MinLength,
} from 'class-validator';

export class LOginDto {
  @ApiProperty({example:"Shohjahon Khalillaev"})
  @IsString()
  name!: string;
  @ApiProperty({example:"+998997933027"})
  @IsPhoneNumber('UZ')
  @IsNotEmpty()
  phone!: string;
  @ApiProperty({example:"Shoh1234"})
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password!: string;
}
