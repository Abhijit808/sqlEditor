import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import questions from '$lib/dummydata/question.json';
import schemaData from '$lib/dummydata/answer_schema.json';

export const load: PageServerLoad = async ({ params }) => {
    const { slug } = params;
    const question =
        questions.questions.find((q) => q.question_id === slug);
    console.log("question", question);
    if (!question) {
        throw error(404, 'Question not found');
    }

    return {
        question,
        schema: schemaData
    };
};