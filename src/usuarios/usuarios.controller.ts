import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import {UsuarioRequest,UsuarioResponse,LoginRequest,LoginResponse}from './dto/usuarios.dto'
import { JwtAuthGuard } from './jwt-auth.guard'; // 🔹 Importa tu guard

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

 @Get('todos')
  async getAll(): Promise<UsuarioResponse[]> {
    return this.usuariosService.getAllUsuarios();
  }

  @Post('crear')
  async  crear(@Body() usuario: UsuarioRequest ): Promise<UsuarioResponse>
   {
    return this.usuariosService.create2(usuario);
  }

    @Post('login')
  async login(@Body() loginDto: LoginRequest): Promise<LoginResponse> {
    return this.usuariosService.login(loginDto);
  }

  @UseGuards(JwtAuthGuard)  // 🔹 Aquí se protege la ruta
  @Get('privada')
  getPrivada(): string {
    return 'Solo puedes acceder si envías un token válido.';
  }
}
