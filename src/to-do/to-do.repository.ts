/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { readFile, writeFile } from 'fs/promises';

@Injectable()
export class ToDoRepository {
	async findOne(id: string) {
		const content = await readFile('to-do.json', 'utf-8');
		const toDoList = JSON.parse(content);
		return toDoList[id];
	}

	async findAll() {
		const content = await readFile('to-do.json', 'utf-8');
		const toDoList = JSON.parse(content);
		return toDoList;
	}

	async create(toDo: string) {
		const content = await readFile('to-do.json', 'utf-8');
		const toDoList = JSON.parse(content);
		const id = Math.floor(Math.random() * 999);
		toDoList[id] = { id, toDo };
		await writeFile('to-do.json', JSON.stringify(toDoList));
	}

	async update(id: string, updatedToDo: string) {
		const content = await readFile('to-do.json', 'utf-8');
		const toDoList = JSON.parse(content);
		toDoList[id] = { id, toDo: updatedToDo };
		await writeFile('to-do.json', JSON.stringify(toDoList));
		return toDoList[id];
	}

	async delete(id: string) {
		const content = await readFile('to-do.json', 'utf-8');
		const toDoList = JSON.parse(content);
		const deletedToDo = toDoList[id];
		delete toDoList[id];
		await writeFile('to-do.json', JSON.stringify(toDoList));
		return deletedToDo;
	}
}
