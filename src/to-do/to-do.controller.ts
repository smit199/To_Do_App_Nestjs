/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
	Body,
	Controller,
	Get,
	NotFoundException,
	Param,
	Patch,
	Post,
	Delete,
} from '@nestjs/common';
import { AddToDoDto } from './dtos/add-to-do.dto';
import { ToDoService } from './to-do.service';

@Controller('to-do')
export class ToDoController {
	constructor(private toDoService: ToDoService) {}

	@Get()
	getAllToDos() {
		return this.toDoService.findAll();
	}

	@Post()
	addToDo(@Body() body: AddToDoDto) {
		console.log(body);
		return this.toDoService.create(body.toDo);
	}

	@Get(':id')
	async getToDO(@Param('id') id: string) {
		console.log(id);
		const toDo = await this.toDoService.findOne(id);
		if (!toDo) {
			throw new NotFoundException('To-Do with given id not found');
		}
		return toDo;
	}

	@Patch(':id')
	async updateToDo(@Param('id') id: string, @Body() body: AddToDoDto) {
		const updatedToDo = await this.toDoService.update(id, body.toDo);
		if (!updatedToDo) {
			throw new NotFoundException('To-Do with given id not found');
		}
		return updatedToDo;
	}

	@Delete(':id')
	async deleteToDo(@Param('id') id: string) {
		const deletedToDo = await this.toDoService.delete(id);
		if (!deletedToDo) {
			throw new NotFoundException('To-Do with given id not found');
		}
		return deletedToDo;
	}
}
