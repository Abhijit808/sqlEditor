<script lang="ts">
    // List of submitted problems with status and details
    interface SubmissionDay {
        date: Date;
        count: number;
    }

    interface Props {
        submissions: SubmissionDay[];
    }

    let { submissions = [] }: Props = $props();

    // Generate mock problem data from submissions
    type Difficulty = 'Easy' | 'Medium' | 'Hard';
    type Status = 'Accepted' | 'Wrong Answer' | 'Time Limit Exceeded' | 'Runtime Error';
    
    interface Problem {
        id: number;
        title: string;
        difficulty: Difficulty;
        status: Status;
        date: Date;
        runtime: string;
        memory: string;
    }

    const problemTitles = [
        'Two Sum', 'Valid Parentheses', 'Merge Two Sorted Lists', 'Best Time to Buy and Sell Stock',
        'Maximum Subarray', 'Climbing Stairs', 'Binary Tree Inorder Traversal', 'Symmetric Tree',
        'Maximum Depth of Binary Tree', 'Convert Sorted Array to BST', 'Balanced Binary Tree',
        'Minimum Depth of Binary Tree', 'Path Sum', 'Single Number', 'Linked List Cycle',
        'LRU Cache', 'Min Stack', 'Intersection of Two Linked Lists', 'Majority Element',
        'Excel Sheet Column Number', 'Reverse Bits', 'Number of 1 Bits', 'Happy Number',
        'Isomorphic Strings', 'Reverse Linked List', 'Contains Duplicate', 'Palindrome Linked List'
    ];

    function generateProblems(): Problem[] {
        const problems: Problem[] = [];
        const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard'];
        const statuses: Status[] = ['Accepted', 'Wrong Answer', 'Time Limit Exceeded', 'Runtime Error'];
        
        // Get recent submissions and create problem entries
        const recentSubmissions = submissions
            .filter(s => s.count > 0)
            .sort((a, b) => b.date.getTime() - a.date.getTime())
            .slice(0, 20);
        
        let problemIndex = 0;
        recentSubmissions.forEach(sub => {
            for (let i = 0; i < Math.min(sub.count, 3); i++) {
                if (problemIndex >= problemTitles.length) problemIndex = 0;
                
                const isAccepted = Math.random() > 0.2;
                problems.push({
                    id: problems.length + 1,
                    title: problemTitles[problemIndex],
                    difficulty: difficulties[Math.floor(Math.random() * 3)],
                    status: isAccepted ? 'Accepted' : statuses[Math.floor(Math.random() * statuses.length)],
                    date: sub.date,
                    runtime: `${Math.floor(Math.random() * 100) + 10}ms`,
                    memory: `${(Math.random() * 10 + 40).toFixed(1)}MB`
                });
                problemIndex++;
            }
        });
        
        return problems.slice(0, 25);
    }

    const problems = generateProblems();

    function getDifficultyClass(difficulty: Difficulty): string {
        switch (difficulty) {
            case 'Easy': return 'text-success bg-success/10';
            case 'Medium': return 'text-warning bg-warning/10';
            case 'Hard': return 'text-error bg-error/10';
        }
    }

    function getStatusClass(status: Status): string {
        switch (status) {
            case 'Accepted': return 'text-success';
            case 'Wrong Answer': return 'text-error';
            case 'Time Limit Exceeded': return 'text-warning';
            case 'Runtime Error': return 'text-error';
        }
    }

    function getStatusIcon(status: Status): string {
        switch (status) {
            case 'Accepted': return 'check_circle';
            case 'Wrong Answer': return 'cancel';
            case 'Time Limit Exceeded': return 'schedule';
            case 'Runtime Error': return 'error';
        }
    }

    function formatDate(date: Date): string {
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        if (days === 0) return 'Today';
        if (days === 1) return 'Yesterday';
        if (days < 7) return `${days} days ago`;
        if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
</script>

<div class="p-6 bg-surface-dark rounded-2xl border border-border-dark">
    <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-white flex items-center gap-2">
            <span class="material-symbols-outlined text-primary">history</span>
            Recent Submissions
        </h2>
        <span class="text-sm text-gray-400">
            <span class="text-white font-semibold">{problems.length}</span> submissions
        </span>
    </div>

    <!-- Problems List -->
    <div class="space-y-2">
        {#each problems as problem}
            <div class="flex items-center gap-4 p-3 rounded-xl bg-background-dark hover:bg-gray-800/50 transition-colors group cursor-pointer">
                <!-- Status Icon -->
                <div class="flex-shrink-0">
                    <span class="material-symbols-outlined {getStatusClass(problem.status)}">{getStatusIcon(problem.status)}</span>
                </div>

                <!-- Problem Info -->
                <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2">
                        <span class="text-white font-medium group-hover:text-primary transition-colors truncate">
                            {problem.title}
                        </span>
                        <span class="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full {getDifficultyClass(problem.difficulty)}">
                            {problem.difficulty}
                        </span>
                    </div>
                    <div class="flex items-center gap-3 mt-1 text-xs text-gray-500">
                        <span class="{getStatusClass(problem.status)} font-medium">{problem.status}</span>
                        {#if problem.status === 'Accepted'}
                            <span class="flex items-center gap-1">
                                <span class="material-symbols-outlined text-xs">timer</span>
                                {problem.runtime}
                            </span>
                            <span class="flex items-center gap-1">
                                <span class="material-symbols-outlined text-xs">memory</span>
                                {problem.memory}
                            </span>
                        {/if}
                    </div>
                </div>

                <!-- Date -->
                <div class="flex-shrink-0 text-sm text-gray-500">
                    {formatDate(problem.date)}
                </div>

                <!-- Arrow -->
                <span class="material-symbols-outlined text-gray-600 group-hover:text-primary transition-colors">
                    chevron_right
                </span>
            </div>
        {/each}
    </div>

    <!-- View All Link -->
    {#if problems.length > 0}
        <div class="mt-4 pt-4 border-t border-border-dark">
            <button class="w-full py-2.5 text-sm font-medium text-primary hover:text-primary/80 flex items-center justify-center gap-2 transition-colors">
                View All Submissions
                <span class="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
        </div>
    {/if}
</div>
