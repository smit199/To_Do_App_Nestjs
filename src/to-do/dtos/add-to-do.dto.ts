import { IsNotEmpty, IsString } from 'class-validator';

export class AddToDoDto {
	@IsString()
	@IsNotEmpty()
	toDo: string;
}
