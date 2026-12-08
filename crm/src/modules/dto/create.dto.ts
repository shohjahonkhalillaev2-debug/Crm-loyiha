import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  MinLength,
} from 'class-validator';
export class CreateCenterDto {
  @ApiProperty()
  @IsString()
  name!: string;
  @ApiProperty()
  @IsPhoneNumber('UZ')
  @IsNotEmpty()
  phone!: string;
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password!: string;
}
  
export class updateCenterDTO extends (CreateCenterDto){}

export class loginDTO{
    @ApiProperty({example:'+998997349523'})
    @IsPhoneNumber('UZ')
    phone:string;

    @ApiProperty({example:'admin1234'})
    @IsString()
    @MinLength(6)
    password:string
}


