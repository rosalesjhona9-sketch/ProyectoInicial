//aca va el puerto y la ruta inical 

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Request, Response } from 'express';

import { UsuariosModule } from './usuarios/usuarios.module';

//si llamo aca users eso se ejecutaria primero  asi tenga las 2 url vacias
//solo llamo cual viene x defecto que controlador nada mas 

  //aca importo user module xk lo del controlador y serviciopara ponerlo en la ruta
async function bootstrap() {
  

 const app = await NestFactory.create(AppModule);//En NestJS no puedes usar app.listen() sin antes crear la aplicación con NestFactory.create(...),

  // Redirige automáticamente la raíz / hacia /users solo con app cambiando hay abajoo usar  usermodule peguntar a leo
  
  app.getHttpAdapter().get('/', (req: Request, res: Response) => {
    res.redirect('/users');
  });
  await app.listen(process.env.PORT ?? 3000);

  //si no lo pongo igual delotro controlador solo con la rutua me da solo es poner uno
}
bootstrap();
//si tengo que llamar a module y eso recien me permite ponerle el puerto ue va escuhar eso
