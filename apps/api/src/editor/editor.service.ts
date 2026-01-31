import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class EditorService {
    constructor(private readonly PrismaService: PrismaService) { }
    async createQuestion({ title, description, difficulty, topic }: { title: string, description: string, difficulty: string, topic: string }) {
        try {
            console.log(title, description, difficulty, topic);
            const question = await this.PrismaService.question.create({
                data: {
                    title: title,
                    description: description,
                    difficulty: difficulty,
                    topic: topic,
                }
            })
            console.log("Question created successfully", question);
            return { success: true, message: 'Question created successfully' };
        } catch (error) {
            console.log(error);
            return { success: false, message: 'Failed to create question' };
        }


    }
    async updateQuestion({ id, title, description, difficulty, topic }: { id: string, title: string, description: string, difficulty: string, topic: string }) {
        try {
            console.log(id, title, description, difficulty, topic);
            const question = await this.PrismaService.question.update({
                where: {
                    id: id,
                },
                data: {
                    title: title,
                    description: description,
                    difficulty: difficulty,
                    topic: topic,
                }
            })
            console.log("Question updated successfully", question);
            return { success: true, message: 'Question updated successfully' };
        } catch (error) {
            console.log(error);
            return { success: false, message: 'Failed to update question' };
        }
    }



    async getQuestion() {
        try {
            const question = await this.PrismaService.question.findMany()
            return { success: true, message: 'Question fetched successfully', data: question };
        } catch (error) {
            console.log(error);
            return { success: false, message: 'Failed to fetch question' };
        }

    }
}
