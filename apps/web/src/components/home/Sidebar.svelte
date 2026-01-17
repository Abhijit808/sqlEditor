<script lang="ts">
    type Discussion = {
        title: string;
        likes: number;
        views: string;
    };
    
    const discussions: Discussion[] = [
        { title: 'Optimizing Self Joins for massive datasets?', likes: 420, views: '2.1k' },
        { title: 'Amazon SDE II SQL Interview Experience', likes: 185, views: '1.5k' },
        { title: 'Difference between RANK, DENSE_RANK and ROW_NUMBER', likes: 892, views: '5k' }
    ];
</script>

<aside class="flex flex-col gap-6">
    <!-- Weekly Contest -->
    <div class="bg-linear-to-br from-indigo-900 to-surface-dark border border-border-dark rounded-xl p-6 relative overflow-hidden">
        <div class="absolute top-0 right-0 p-4 opacity-10">
            <span class="material-symbols-outlined text-9xl text-white">trophy</span>
        </div>
        <div class="relative z-10">
            <div class="flex items-center gap-2 mb-2 text-indigo-300 font-bold uppercase text-xs tracking-wider">
                <span class="size-2 rounded-full bg-indigo-400 animate-pulse"></span>
                Upcoming
            </div>
            <h3 class="text-xl font-bold text-white mb-2">Weekly Contest 375</h3>
            <p class="text-indigo-200 text-sm mb-6">Compete with global SQL experts and boost your rating.</p>
            
            <div class="flex gap-2 mb-6">
                <div class="bg-black/30 rounded px-2 py-1 text-center min-w-[3rem]">
                    <span class="block text-lg font-bold">02</span>
                    <span class="block text-[10px] text-gray-400 uppercase">Days</span>
                </div>
                <div class="bg-black/30 rounded px-2 py-1 text-center min-w-[3rem]">
                    <span class="block text-lg font-bold">14</span>
                    <span class="block text-[10px] text-gray-400 uppercase">Hrs</span>
                </div>
                <div class="bg-black/30 rounded px-2 py-1 text-center min-w-[3rem]">
                    <span class="block text-lg font-bold">32</span>
                    <span class="block text-[10px] text-gray-400 uppercase">Min</span>
                </div>
            </div>
            
            <button class="w-full bg-white text-indigo-900 font-bold py-2 rounded-lg hover:bg-gray-100 transition-colors">
                Register Now
            </button>
        </div>
    </div>
    
    <!-- Community Discuss -->
    <div class="bg-surface-dark border border-border-dark rounded-xl p-6">
        <h3 class="font-bold text-lg mb-4 flex items-center gap-2">
            <span class="material-symbols-outlined text-primary">forum</span>
            Top Discussions
        </h3>
        <div class="flex flex-col gap-4">
            {#each discussions as discussion, i}
                <a class="block group" href="/">
                    <h4 class="text-sm font-medium mb-1 group-hover:text-primary transition-colors line-clamp-1">{discussion.title}</h4>
                    <div class="flex items-center gap-3 text-xs text-gray-500">
                        <span class="flex items-center gap-1">
                            <span class="material-symbols-outlined text-[14px]">thumb_up</span>
                            {discussion.likes}
                        </span>
                        <span class="flex items-center gap-1">
                            <span class="material-symbols-outlined text-[14px]">visibility</span>
                            {discussion.views}
                        </span>
                    </div>
                </a>
                {#if i < discussions.length - 1}
                    <div class="h-px bg-border-dark"></div>
                {/if}
            {/each}
        </div>
    </div>
</aside>
