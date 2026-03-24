import { IsNotEmpty, IsString } from 'class-validator';

export class RefreshTokenDto {
  @IsString({ message: 'RefreshToken phải là chuỗi' })
  @IsNotEmpty({ message: 'RefreshToken không được để trống' })
  refreshToken: string;
}
