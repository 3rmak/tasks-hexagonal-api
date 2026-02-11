export class LoginResponseDto {
  user: {
    id: string;
    name: string;
    email: string;
  };
  accessToken: string;
}
