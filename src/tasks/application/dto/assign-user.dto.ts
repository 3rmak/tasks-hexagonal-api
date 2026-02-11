import { IsNotEmpty, IsUUID } from 'class-validator';

export class AssignUserDto {
  @IsUUID()
  @IsNotEmpty()
  userId: string;
}
