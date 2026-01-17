<script lang="ts">
    import QuestionHeader from '../../../components/question/QuestionHeader.svelte';
    import QuestionBody from '../../../components/question/QuestionBody.svelte';
    import QuestionSidebar from '../../../components/question/QuestionSidebar.svelte';
    import AnswerNavbar from '../../../components/Answer/AnswerNavbar.svelte';
    import AnswerEditor from '../../../components/Answer/AnswerEditor.svelte';
    import AnswerPanel from '../../../components/Answer/AnswerPanel.svelte';

    let { data } = $props();
    
    const question = $derived(data?.question ?? {
        name: 'Sample Question: Find Max Subarray Sum',
        description: `Given an array of integers, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum. Provide an explanation and example.`,
        difficulty: 'Medium',
        tags: ['array', 'dynamic programming', 'sql']
    });
    
    // Get schema from server load
    const schema = $derived(data?.schema ?? null);
    
    // Sample expected output data
    const expectedOutput = [
        { id: 1, email: 'john@example.com', created_at: '2024-01-15' },
        { id: 2, email: 'jane@example.com', created_at: '2024-01-16' },
        { id: 3, email: 'bob@example.com', created_at: '2024-01-17' }
    ];
    
    // Sample user output (will be populated when user runs query)
    let userOutput = $state<any[]>([]);
    let isLoading = $state(false);
    
    // Active view state
    let activeView = $state<'editor' | 'schema' | 'run' | 'submit'>('editor');
    
    function handleNavClick(view: 'editor' | 'schema' | 'run' | 'submit') {
        activeView = view;
    }
</script>

<div class="container mx-auto px-4 py-6">
    <div class="flex flex-col md:flex-row gap-6 items-start">
        <main class="w-full md:w-1/2">
            <div class="bg-surface-dark rounded-xl p-4 md:p-6 shadow-lg shadow-black/30 dark:shadow-white/10 space-y-4">
                <QuestionHeader {question} />
                <QuestionBody {question} />
                <QuestionSidebar {question} />
            </div>
        </main>
        <aside class="w-full md:w-1/2">
            <div class="h-full flex flex-col gap-4">
              <AnswerNavbar active={activeView} onclick={handleNavClick}/>
               <AnswerEditor {activeView} {schema}/>
               <AnswerPanel {expectedOutput} {userOutput} {isLoading}/>
            </div>
        </aside>
    </div>
</div>