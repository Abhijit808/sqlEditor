<script lang="ts">
    // Profile statistics display
    interface Props {
        totalSolved: number;
        easySolved: number;
        mediumSolved: number;
        hardSolved: number;
        currentStreak: number;
    }

    let { totalSolved, easySolved, mediumSolved, hardSolved, currentStreak }: Props = $props();
</script>

<div class="p-6 bg-surface-dark rounded-2xl border border-border-dark">
    <h2 class="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <span class="material-symbols-outlined text-primary">bar_chart</span>
        Problem Statistics
    </h2>

    <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <!-- Total Solved -->
        <div class="bg-background-dark rounded-xl p-4 text-center border border-border-dark">
            <div class="text-3xl font-bold text-white mb-1">{totalSolved}</div>
            <div class="text-sm text-gray-400">Total Solved</div>
        </div>

        <!-- Easy -->
        <div class="bg-background-dark rounded-xl p-4 text-center border border-border-dark">
            <div class="text-3xl font-bold text-success mb-1">{easySolved}</div>
            <div class="text-sm text-gray-400 flex items-center justify-center gap-1">
                <span class="size-2 rounded-full bg-success"></span>
                Easy
            </div>
        </div>

        <!-- Medium -->
        <div class="bg-background-dark rounded-xl p-4 text-center border border-border-dark">
            <div class="text-3xl font-bold text-warning mb-1">{mediumSolved}</div>
            <div class="text-sm text-gray-400 flex items-center justify-center gap-1">
                <span class="size-2 rounded-full bg-warning"></span>
                Medium
            </div>
        </div>

        <!-- Hard -->
        <div class="bg-background-dark rounded-xl p-4 text-center border border-border-dark">
            <div class="text-3xl font-bold text-danger mb-1">{hardSolved}</div>
            <div class="text-sm text-gray-400 flex items-center justify-center gap-1">
                <span class="size-2 rounded-full bg-danger"></span>
                Hard
            </div>
        </div>

        <!-- Streak -->
        <div class="bg-background-dark rounded-xl p-4 text-center border border-border-dark col-span-2 lg:col-span-1">
            <div class="text-3xl font-bold text-orange-400 mb-1 flex items-center justify-center gap-1">
                <span class="material-symbols-outlined text-2xl">local_fire_department</span>
                {currentStreak}
            </div>
            <div class="text-sm text-gray-400">Day Streak</div>
        </div>
    </div>
</div>
