<script lang="ts">
    // Hero component with daily challenge and side widgets
    const trendingCompanies = ['Google (42)', 'Amazon (38)', 'Meta (25)', 'Uber (12)'];
</script>

<section class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <!-- Main Hero Card -->
    <div class="lg:col-span-8 rounded-xl bg-surface-dark border border-border-dark overflow-hidden relative group">
        <!-- Background decoration -->
        <div class="absolute inset-0 bg-linear-to-r from-primary/10 to-transparent pointer-events-none"></div>
        <div class="absolute right-0 top-0 bottom-0 w-1/3 bg-[url('https://placeholder.pics/svg/300/1e2329/2c3545/code')] bg-cover opacity-10 mix-blend-overlay"></div>
        
        <div class="p-8 relative z-10 flex flex-col justify-between h-full min-h-[280px]">
            <div>
                <div class="flex items-center gap-3 mb-4">
                    <span class="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-primary/20">Daily Challenge</span>
                    <span class="flex items-center gap-1 text-gray-400 text-sm">
                        <span class="material-symbols-outlined text-[16px]">calendar_today</span>
                        Nov 14, 2023
                    </span>
                </div>
                <h1 class="text-3xl md:text-4xl font-bold mb-3 leading-tight">Department Top Three Salaries</h1>
                <p class="text-gray-400 max-w-xl text-lg mb-6">Write a solution to find the employees who are high earners in each of the departments.</p>
                <div class="flex flex-wrap gap-3 mb-8">
                    <span class="px-2.5 py-1 rounded-md bg-warning/10 text-warning text-xs font-medium border border-warning/20">Medium</span>
                    <span class="px-2.5 py-1 rounded-md bg-gray-800 text-gray-300 text-xs font-medium border border-gray-700">Window Functions</span>
                    <span class="px-2.5 py-1 rounded-md bg-gray-800 text-gray-300 text-xs font-medium border border-gray-700">Joins</span>
                </div>
            </div>
            <div class="flex items-center gap-4">
                <button class="bg-primary hover:bg-blue-600 text-white px-6 py-2.5 rounded-lg font-bold shadow-lg shadow-primary/25 transition-all flex items-center gap-2 group/btn">
                    <span>Solve Problem</span>
                    <span class="material-symbols-outlined text-[18px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                </button>
                <button class="bg-transparent hover:bg-white/5 text-white border border-border-dark px-4 py-2.5 rounded-lg font-medium transition-colors">
                    View Discussion
                </button>
            </div>
        </div>
    </div>
    
    <!-- Right Side Widgets -->
    <div class="lg:col-span-4 flex flex-col gap-6">
        <!-- Progress Widget -->
        <div class="flex-1 bg-surface-dark border border-border-dark rounded-xl p-6 flex flex-col justify-center">
            <div class="flex items-center justify-between mb-4">
                <h3 class="font-bold text-lg">Session Progress</h3>
                <div class="size-8 rounded-lg bg-gray-800 flex items-center justify-center text-primary">
                    <span class="material-symbols-outlined">trending_up</span>
                </div>
            </div>
            <div class="flex items-end gap-2 mb-2">
                <span class="text-4xl font-bold">12</span>
                <span class="text-gray-500 mb-1.5">/ 50 Problems</span>
            </div>
            <div class="w-full bg-gray-800 rounded-full h-2 mb-4">
                <div class="bg-success h-2 rounded-full" style="width: 24%"></div>
            </div>
            <p class="text-sm text-gray-400">You're in the top <span class="text-white font-bold">15%</span> of users this week!</p>
        </div>
        
        <!-- Trending Companies Widget -->
        <div class="flex-1 bg-surface-dark border border-border-dark rounded-xl p-6 flex flex-col justify-center">
            <h3 class="font-bold text-lg mb-4">Trending Companies</h3>
            <div class="flex flex-wrap gap-2">
                {#each trendingCompanies as company}
                    <span class="px-3 py-1.5 rounded-lg bg-gray-800 border border-gray-700 text-sm hover:border-gray-500 cursor-pointer transition-colors">{company}</span>
                {/each}
            </div>
        </div>
    </div>
</section>