<script lang="ts">
    // Codeforces-style submission heatmap
    interface SubmissionDay {
        date: Date;
        count: number;
    }

    interface Props {
        submissions: SubmissionDay[];
    }

    let { submissions = [] }: Props = $props();

    // Generate 52 weeks of data (364 days)
    const weeks = 52;
    const daysPerWeek = 7;
    
    // Get the date range
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - (weeks * daysPerWeek - 1));

    // Create a map of date -> count for quick lookup
    const submissionMap = new Map<string, number>();
    submissions.forEach(s => {
        const dateKey = s.date.toISOString().split('T')[0];
        submissionMap.set(dateKey, s.count);
    });

    // Generate grid data
    function generateGridData() {
        const grid: { date: Date; count: number; dateStr: string }[][] = [];
        const current = new Date(startDate);
        
        // Adjust to start from Sunday
        const dayOfWeek = current.getDay();
        current.setDate(current.getDate() - dayOfWeek);
        
        for (let week = 0; week < weeks; week++) {
            const weekData: { date: Date; count: number; dateStr: string }[] = [];
            for (let day = 0; day < daysPerWeek; day++) {
                const dateKey = current.toISOString().split('T')[0];
                const count = submissionMap.get(dateKey) || 0;
                weekData.push({
                    date: new Date(current),
                    count,
                    dateStr: current.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
                });
                current.setDate(current.getDate() + 1);
            }
            grid.push(weekData);
        }
        return grid;
    }

    const gridData = generateGridData();

    // Get month labels
    function getMonthLabels() {
        const labels: { month: string; position: number }[] = [];
        let lastMonth = -1;
        
        gridData.forEach((week, weekIndex) => {
            const date = week[0].date;
            const month = date.getMonth();
            if (month !== lastMonth) {
                labels.push({
                    month: date.toLocaleDateString('en-US', { month: 'short' }),
                    position: weekIndex
                });
                lastMonth = month;
            }
        });
        return labels;
    }

    const monthLabels = getMonthLabels();

    // Get color based on count
    function getColor(count: number): string {
        if (count === 0) return 'bg-gray-800';
        if (count === 1) return 'bg-emerald-900';
        if (count <= 3) return 'bg-emerald-700';
        if (count <= 6) return 'bg-emerald-500';
        return 'bg-emerald-400';
    }

    // Total submissions
    const totalSubmissions = submissions.reduce((acc, s) => acc + s.count, 0);

    // Tooltip state
    let tooltipData = $state<{ x: number; y: number; text: string } | null>(null);

    function showTooltip(event: MouseEvent, day: { dateStr: string; count: number }) {
        const rect = (event.target as HTMLElement).getBoundingClientRect();
        tooltipData = {
            x: rect.left + rect.width / 2,
            y: rect.top - 8,
            text: `${day.count} submission${day.count !== 1 ? 's' : ''} on ${day.dateStr}`
        };
    }

    function hideTooltip() {
        tooltipData = null;
    }
</script>

<div class="p-6 bg-surface-dark rounded-2xl border border-border-dark">
    <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-white flex items-center gap-2">
            <span class="material-symbols-outlined text-success">calendar_month</span>
            Submission Activity
        </h2>
        <div class="text-sm text-gray-400">
            <span class="text-white font-semibold">{totalSubmissions}</span> submissions in the last year
        </div>
    </div>

    <!-- Month labels -->
    <div class="flex gap-[3px] mb-2 ml-8 text-xs text-gray-500 overflow-hidden">
        {#each monthLabels as label}
            <div style="margin-left: {label.position === 0 ? 0 : (label.position * 15 - (monthLabels.indexOf(label) > 0 ? monthLabels[monthLabels.indexOf(label) - 1].position * 15 + 30 : 0))}px">
                {label.month}
            </div>
        {/each}
    </div>

    <!-- Heatmap grid -->
    <div class="flex gap-1">
        <!-- Day labels -->
        <div class="flex flex-col gap-[3px] text-xs text-gray-500 pr-2">
            <div class="h-[12px]"></div>
            <div class="h-[12px] flex items-center">Mon</div>
            <div class="h-[12px]"></div>
            <div class="h-[12px] flex items-center">Wed</div>
            <div class="h-[12px]"></div>
            <div class="h-[12px] flex items-center">Fri</div>
            <div class="h-[12px]"></div>
        </div>

        <!-- Grid -->
        <div class="flex gap-[3px] overflow-x-auto pb-2">
            {#each gridData as week}
                <div class="flex flex-col gap-[3px]">
                    {#each week as day}
                        <div 
                            class="size-[12px] rounded-sm {getColor(day.count)} cursor-pointer transition-all hover:ring-2 hover:ring-white/30"
                            onmouseenter={(e) => showTooltip(e, day)}
                            onmouseleave={hideTooltip}
                        ></div>
                    {/each}
                </div>
            {/each}
        </div>
    </div>

    <!-- Legend -->
    <div class="flex items-center justify-end gap-2 mt-4 text-xs text-gray-400">
        <span>Less</span>
        <div class="size-[12px] rounded-sm bg-gray-800"></div>
        <div class="size-[12px] rounded-sm bg-emerald-900"></div>
        <div class="size-[12px] rounded-sm bg-emerald-700"></div>
        <div class="size-[12px] rounded-sm bg-emerald-500"></div>
        <div class="size-[12px] rounded-sm bg-emerald-400"></div>
        <span>More</span>
    </div>
</div>

<!-- Tooltip -->
{#if tooltipData}
    <div 
        class="fixed z-50 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-full"
        style="left: {tooltipData.x}px; top: {tooltipData.y}px"
    >
        {tooltipData.text}
        <div class="absolute left-1/2 -bottom-1 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
    </div>
{/if}
