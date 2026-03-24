import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Email không hợp lệ' })
  @IsNotEmpty({ message: 'Email không được để trống' })
  email: string;

  @IsString({ message: 'Password phải là chuỗi' })
  @IsNotEmpty({ message: 'Password không được để trống' })
  @MinLength(6, { message: 'Password phải ít nhất 6 ký tự' })
  password: string;

  @IsString({ message: 'FullName phải là chuỗi' })
  @IsNotEmpty({ message: 'FullName không được để trống' })
  fullName: string;
}
