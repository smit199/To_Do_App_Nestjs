import { Module } from '@nestjs/common';
import { ToDoController } from './to-do.controller';
import { ToDoService } from './to-do.service';
import { ToDoRepository } from './to-do.repository';

@Module({
	controllers: [ToDoController],
	providers: [ToDoService, ToDoRepository],
})
export class ToDoModule {}
