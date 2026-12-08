import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateRoomDto {
  @ApiProperty({ example: '303-xona' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 12 })
  @IsInt()
  @Min(1)
  capacity: number;
}
