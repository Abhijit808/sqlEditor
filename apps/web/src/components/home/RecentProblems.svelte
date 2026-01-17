<script lang="ts">
    import raw from '$lib/dummydata/question.json';

    type Difficulty = 'easy' | 'medium' | 'hard';
    type Topic = 'joins' | 'unions' | 'subqueries' | 'all';

    type Question = {
        id: number;
        question_id: string;
        solution_id: string;
        name: string;
        description: string;
        accuracy: number | null;
        difficulty: Difficulty;
        topic: Topic;
    };

    const data = raw as { questions: Question[]; topics: Topic[] };
    
    // Filter state
    let activeFilter = $state<'all' | Difficulty>('all');
    
    // Filter questions based on active filter
    let filteredQuestions = $derived(
        activeFilter === 'all' 
            ? data.questions.slice(0, 6) 
            : data.questions.filter(q => q.difficulty === activeFilter).slice(0, 6)
    );
    
    const setFilter = (filter: 'all' | Difficulty) => {
        activeFilter = filter;
    };

    const getDifficultyColor = (d: Difficulty) => {
        switch(d) {
            case 'easy': return 'text-success';
            case 'medium': return 'text-warning';
            case 'hard': return 'text-danger';
        }
    };
    
    // Simulated completion status (alternating for demo)
    const isCompleted = (index: number) => index % 3 === 0;
    
    // Generate random acceptance rate for demo
    const getAcceptance = (id: number) => {
        const rates = ['92.4%', '71.2%', '45.8%', '48.1%', '38.5%', '62.3%'];
        return rates[id % rates.length];
    };
</script>

<div class="flex flex-col gap-4">
    <div class="flex items-center justify-between">
        <div class="flex gap-4">
            <h2 class="text-xl font-bold">Recent Problems</h2>
            <div class="flex bg-surface-dark rounded-lg p-1 border border-border-dark">
                <button 
                    class="px-3 py-1 text-xs font-bold rounded transition-colors {activeFilter === 'all' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}"
                    onclick={() => setFilter('all')}
                >All</button>
                <button 
                    class="px-3 py-1 text-xs font-bold rounded transition-colors {activeFilter === 'hard' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}"
                    onclick={() => setFilter('hard')}
                >Hard</button>
                <button 
                    class="px-3 py-1 text-xs font-bold rounded transition-colors {activeFilter === 'medium' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}"
                    onclick={() => setFilter('medium')}
                >Medium</button>
                <button 
                    class="px-3 py-1 text-xs font-bold rounded transition-colors {activeFilter === 'easy' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}"
                    onclick={() => setFilter('easy')}
                >Easy</button>
            </div>
        </div>
    </div>
    
    <div class="bg-surface-dark border border-border-dark rounded-xl overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="border-b border-border-dark bg-gray-800/50 text-xs uppercase text-gray-400 font-semibold tracking-wider">
                        <th class="px-6 py-4 w-12 text-center">Status</th>
                        <th class="px-6 py-4">Title</th>
                        <th class="px-6 py-4 w-32">Acceptance</th>
                        <th class="px-6 py-4 w-32">Difficulty</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-border-dark text-sm">
                    {#each filteredQuestions as q, i}
                        <tr class="hover:bg-white/5 transition-colors group cursor-pointer">
                            <td class="px-6 py-4 text-center">
                                {#if isCompleted(i)}
                                    <span class="material-symbols-outlined text-success text-[20px]">check_circle</span>
                                {:else}
                                    <span class="material-symbols-outlined text-gray-600 text-[20px]">radio_button_unchecked</span>
                                {/if}
                            </td>
                            <td class="px-6 py-4 font-medium text-white group-hover:text-primary transition-colors">
                                <a href="/question/{q.question_id}">{q.id}. {q.name}</a>
                            </td>
                            <td class="px-6 py-4 text-gray-400">{getAcceptance(q.id)}</td>
                            <td class="px-6 py-4 {getDifficultyColor(q.difficulty)} font-medium capitalize">{q.difficulty === 'easy' ? 'Easy' : q.difficulty === 'medium' ? 'Medium' : 'Hard'}</td>
                        </tr>
                    {/each}
                </tbody>
            </table>
        </div>
        <div class="px-6 py-4 border-t border-border-dark flex justify-center">
            <button class="text-sm font-medium text-gray-400 hover:text-white flex items-center gap-1 transition-colors">
                Show more
                <span class="material-symbols-outlined text-[16px]">expand_more</span>
            </button>
        </div>
    </div>
</div>
