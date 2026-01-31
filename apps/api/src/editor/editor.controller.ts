import { Body, Controller, Get, Post } from '@nestjs/common';
import { EditorService } from './editor.service';

@Controller('editor')
export class EditorController {
    constructor(private readonly EditorService: EditorService) { }
    @Post('/create/question')
    async createQuestion(@Body() { title, description, difficulty, topic }: { title: string, description: string, difficulty: string, topic: string }) {
        return this.EditorService.createQuestion({ title, description, difficulty, topic })
    }
    @Post("/update/question")
    async updateQuestion(@Body() { id, title, description, difficulty, topic }: { id: string, title: string, description: string, difficulty: string, topic: string }) {
        return this.EditorService.updateQuestion({ id, title, description, difficulty, topic })
    }
    @Get('/get/question')
    async getQuestion() {
        return this.EditorService.getQuestion()
    }

}
