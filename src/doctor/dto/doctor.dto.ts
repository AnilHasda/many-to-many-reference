import { IsNotEmpty, IsString } from 'class-validator';

export class DoctorDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  speciality: string;

  @IsNotEmpty()
  @IsString()
  email: string;
}
