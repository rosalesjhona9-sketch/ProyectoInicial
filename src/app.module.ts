import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Hace que las variables estén disponibles globalmente
    }),
    UsuariosModule, // Tu módulo de usuarios
  ],
  controllers: [AppController],
  providers: [
    AppService,
    PrismaService, // Servicio global de Prisma
  ],
  exports: [PrismaService], // Para que otros módulos puedan usarlo
})
export class AppModule {}