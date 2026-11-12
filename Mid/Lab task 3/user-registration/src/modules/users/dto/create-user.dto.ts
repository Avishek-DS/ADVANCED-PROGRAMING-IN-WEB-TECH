import { Type } from "class-transformer";
import {
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsStrongPassword,
  Matches,
  Max,
  Min,
  MinLength,
} from "class-validator";

export class CreateUserDto {

  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  fullName!: string;

  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  @IsStrongPassword(
    {
      minLength: 8,
      minUppercase: 1,
      minLowercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    },
    {
      message:
        "password must be at least 8 characters and include uppercase, lowercase, number and special character",
    },
  )
  password!: string;

  @Type(() => Number)
  @IsInt()
  @Min(18)
  @Max(60)
  age!: number;

  @IsNotEmpty()
  @IsString()
  @Matches(/^01\d{9}$/, {
    message: "phone must be exactly 11 digits and start with 01",
  })
  phone!: string;

  @IsIn(["student", "teacher"], {
    message: "accountType must be either student or teacher",
  })
  accountType!: string;
  @IsOptional()
  @IsString()
  @MinLength(10)
  address?: string;
}
