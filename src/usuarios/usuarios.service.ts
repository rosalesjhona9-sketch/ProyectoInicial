import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsuarioRequest, UsuarioResponse, LoginRequest, LoginResponse } from './dto/usuarios.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsuariosService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService, // 🔹 Inyectamos JwtService
  ) {}

  bienvenida() {
    return 'Bienvenido a usuarios service';
  }

  // Crear usuario con rol automático y contraseña encriptadaa
  async create2(usuario: UsuarioRequest): Promise<UsuarioResponse> {
    const hashedPassword = await bcrypt.hash(usuario.password, 10);

    const respuesta = await this.prisma.usuario.create({
      data: {
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        rol: 'usuario',
        password: hashedPassword,
      },
    });

    const response = new UsuarioResponse();
    response.id_Test = respuesta.id;
    response.nombre = respuesta.nombre;
    response.apellido = respuesta.apellido;
    response.fechaCreacion = respuesta.fechaCreacion.toDateString();

    return response;
  }


  // Login y generación de JWT
  async login(loginDto: LoginRequest): Promise<LoginResponse> {
    // Buscar usuario por nombre (debe ser único en Prisma)
    const user = await this.prisma.usuario.findFirst({
  where: { nombre: loginDto.nombre },
  });

    if (!user) throw new Error('Usuario o contraseña incorrecta');

    // Comparar contraseña
    const isMatch = await bcrypt.compare(loginDto.password, user.password);
    if (!isMatch) throw new Error('Usuario o contraseña incorrecta');

    // Generar JWT
    const payload = { sub: user.id, nombre: user.nombre, rol: user.rol };
    const accessToken = this.jwtService.sign(payload);

    return { accessToken };
  }


  async getAllUsuarios(): Promise<UsuarioResponse[]> {
  return await this.prisma.$queryRaw<UsuarioResponse[]>`
    SELECT * FROM getallusers();
  `;
}

}
