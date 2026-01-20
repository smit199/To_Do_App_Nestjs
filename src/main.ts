import { NestFactory } from '@nestjs/core';
import { ToDoModule } from './to-do/to-do.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
	const app = await NestFactory.create(ToDoModule);
	app.useGlobalPipes(new ValidationPipe());
	await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
