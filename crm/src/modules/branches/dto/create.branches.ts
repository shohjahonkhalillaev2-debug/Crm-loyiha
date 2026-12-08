import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';

export class CreateBranchDto {
  @ApiProperty({ example: 'Chilonzor filiali' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '+98997933028' })
  @IsPhoneNumber('UZ')
  phone: string;

  @ApiProperty({ example: 'Toshkent shahar' })
  @IsString()
  @IsNotEmpty()
  address: string;
}
