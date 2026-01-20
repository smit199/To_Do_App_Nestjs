import { Injectable } from '@nestjs/common';
import { ToDoRepository } from './to-do.repository';

@Injectable()
export class ToDoService {
	constructor(private toDoRepo: ToDoRepository) {}

	findOne(id: string) {
		return this.toDoRepo.findOne(id);
	}

	findAll() {
		return this.toDoRepo.findAll();
	}

	create(toDo: string) {
		return this.toDoRepo.create(toDo);
	}

	update(id: string, updatedToDo: string) {
		return this.toDoRepo.update(id, updatedToDo);
	}

	delete(id: string) {
		return this.toDoRepo.delete(id);
	}
}
