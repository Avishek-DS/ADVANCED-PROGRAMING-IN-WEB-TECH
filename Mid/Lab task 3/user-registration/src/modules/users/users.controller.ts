import { Body, Controller, Post } from "@nestjs/common";
import { CreateUserDto } from "@/modules/users/dto/create-user.dto";

@Controller("users")
export class UsersController {
  // POST /users/register
  // ValidationPipe  DTO before checking it; their ant fault function can not run(400)
  @Post("register")
  register(@Body() createUserDto: CreateUserDto) {
    return {
      message: "User registered successfully",
      user: {
        fullName: createUserDto.fullName,
        email: createUserDto.email,
        age: createUserDto.age,
        accountType: createUserDto.accountType,
      },
    };
  }
}
