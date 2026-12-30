import { Equals, IsEmail, IsNotEmpty, Matches, MinLength } from "class-validator";

export class LoginForm {
  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;

  @IsNotEmpty({ message: "Password is required" })
  password!: string;

  remember!: boolean;
}

export class SignupForm {
  @IsNotEmpty({ message: "First name is required" })
  firstName!: string;

  @IsNotEmpty({ message: "Last name is required" })
  lastName!: string;

  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;

  @MinLength(8, { message: "Use at least 8 characters" })
  @Matches(/(?=.*[A-Za-z])(?=.*\d)/, { message: "Include a letter and a number" })
  password!: string;

  @Equals(true, { message: "You must agree before creating an account" })
  agree!: boolean;
}

export class ForgotPasswordForm {
  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;
}
