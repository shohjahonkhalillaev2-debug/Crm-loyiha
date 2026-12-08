import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LOginDto } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() payload: LOginDto) {
    return this.authService.login(payload);
  }

  @Post('login/creator')
  loginCreator(@Body() payload: LOginDto) {
    return this.authService.loginCreator(payload);
  }
}
