export class UsuarioRequest {
  nombre: string;
  apellido: string;
  password:string;
  
}


export class UsuarioResponse {
  id_Test:number;
  nombre: string;
  apellido: string;
  fechaCreacion:string;
}

//////////////////////////////////////
export class LoginRequest {
  nombre: string;
  password: string;
}

export class LoginResponse {
  accessToken: string;
}
