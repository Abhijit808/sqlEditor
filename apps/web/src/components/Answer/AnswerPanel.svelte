<script lang="ts">
    let { expectedOutput = [], userOutput = [], isLoading = false } = $props();
    
    let activeTab = $state<'expected' | 'user' | 'compare'>('compare');
    
    function setTab(tab: 'expected' | 'user' | 'compare') {
        activeTab = tab;
    }
    
    // Helper to format table data
    function formatCellValue(value: any): string {
        if (value === null) return 'NULL';
        if (value === undefined) return '';
        if (typeof value === 'object') return JSON.stringify(value);
        return String(value);
    }
    
    // Get column headers from data
    function getColumns(data: any[]): string[] {
        if (!data || data.length === 0) return [];
        const firstRow = data[0];
        return Object.keys(firstRow);
    }
    
    // Check if outputs match
    function checkMatch(): boolean {
        if (!expectedOutput || !userOutput) return false;
        if (expectedOutput.length !== userOutput.length) return false;
        
        const expectedStr = JSON.stringify(expectedOutput);
        const userStr = JSON.stringify(userOutput);
        return expectedStr === userStr;
    }
    
    let isMatch = $derived(checkMatch());
</script>

<div class="answer-panel bg-surface-dark rounded-xl shadow-lg shadow-black/30 overflow-hidden">
    <!-- Header with tabs -->
    <div class="panel-header flex items-center justify-between border-b border-border-dark px-4 py-3">
        <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-primary">table_view</span>
            <h3 class="text-sm font-semibold text-white">Query Results</h3>
        </div>
        
        <!-- Tab buttons -->
        <div class="flex items-center gap-1 bg-background-dark rounded-lg p-1">
            <button
                class="tab-btn px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
                class:active={activeTab === 'compare'}
                onclick={() => setTab('compare')}
            >
                <span class="material-symbols-outlined text-[14px] mr-1">compare_arrows</span>
                Compare
            </button>
            <button
                class="tab-btn px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
                class:active={activeTab === 'expected'}
                onclick={() => setTab('expected')}
            >
                <span class="material-symbols-outlined text-[14px] mr-1">check_circle</span>
                Expected
            </button>
            <button
                class="tab-btn px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
                class:active={activeTab === 'user'}
                onclick={() => setTab('user')}
            >
                <span class="material-symbols-outlined text-[14px] mr-1">person</span>
                Your Output
            </button>
        </div>
    </div>
    
    <!-- Status bar -->
    {#if userOutput && userOutput.length > 0}
        <div 
            class="status-bar px-4 py-2 flex items-center gap-2 text-xs font-medium"
            class:success={isMatch}
            class:error={!isMatch}
        >
            {#if isMatch}
                <span class="material-symbols-outlined text-[16px]">task_alt</span>
                <span>Output matches expected result!</span>
            {:else}
                <span class="material-symbols-outlined text-[16px]">error</span>
                <span>Output differs from expected result</span>
            {/if}
        </div>
    {/if}
    
    <!-- Content area -->
    <div class="panel-content p-4 max-h-[40vh] overflow-auto">
        {#if isLoading}
            <div class="loading-state flex flex-col items-center justify-center py-12 text-gray-400">
                <div class="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mb-3"></div>
                <span class="text-sm">Executing query...</span>
            </div>
        {:else if activeTab === 'compare'}
            <!-- Compare view - side by side -->
            <div class="compare-grid grid grid-cols-2 gap-4">
                <!-- Expected Output -->
                <div class="output-section">
                    <div class="section-header flex items-center gap-2 mb-2">
                        <span class="material-symbols-outlined text-success text-[16px]">check_circle</span>
                        <span class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Expected Output</span>
                        <span class="text-xs text-gray-500">({expectedOutput?.length || 0} rows)</span>
                    </div>
                    {@render outputTable(expectedOutput, 'expected')}
                </div>
                
                <!-- User Output -->
                <div class="output-section">
                    <div class="section-header flex items-center gap-2 mb-2">
                        <span class="material-symbols-outlined text-primary text-[16px]">person</span>
                        <span class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Your Output</span>
                        <span class="text-xs text-gray-500">({userOutput?.length || 0} rows)</span>
                    </div>
                    {@render outputTable(userOutput, 'user')}
                </div>
            </div>
        {:else if activeTab === 'expected'}
            <!-- Expected only view -->
            <div class="output-section">
                <div class="section-header flex items-center gap-2 mb-3">
                    <span class="material-symbols-outlined text-success text-[16px]">check_circle</span>
                    <span class="text-sm font-semibold text-white">Expected Output</span>
                    <span class="text-xs text-gray-500 ml-auto">{expectedOutput?.length || 0} rows</span>
                </div>
                {@render outputTable(expectedOutput, 'expected')}
            </div>
        {:else}
            <!-- User output only view -->
            <div class="output-section">
                <div class="section-header flex items-center gap-2 mb-3">
                    <span class="material-symbols-outlined text-primary text-[16px]">person</span>
                    <span class="text-sm font-semibold text-white">Your Output</span>
                    <span class="text-xs text-gray-500 ml-auto">{userOutput?.length || 0} rows</span>
                </div>
                {@render outputTable(userOutput, 'user')}
            </div>
        {/if}
    </div>
</div>

{#snippet outputTable(data: any[], type: 'expected' | 'user')}
    {#if !data || data.length === 0}
        <div class="empty-state flex flex-col items-center justify-center py-8 text-gray-500">
            <span class="material-symbols-outlined text-[32px] mb-2">inbox</span>
            <span class="text-sm">{type === 'expected' ? 'No expected output' : 'Run your query to see results'}</span>
        </div>
    {:else}
        <div class="table-wrapper overflow-x-auto rounded-lg border border-border-dark">
            <table class="data-table w-full text-xs">
                <thead>
                    <tr class="bg-background-dark/50">
                        {#each getColumns(data) as column}
                            <th class="px-3 py-2 text-left font-semibold text-gray-400 uppercase tracking-wide border-b border-border-dark">
                                {column}
                            </th>
                        {/each}
                    </tr>
                </thead>
                <tbody>
                    {#each data as row, rowIndex}
                        <tr class="hover:bg-background-dark/30 transition-colors" class:even={rowIndex % 2 === 0}>
                            {#each getColumns(data) as column}
                                <td class="px-3 py-2 text-gray-300 border-b border-border-dark/50">
                                    {formatCellValue(row[column])}
                                </td>
                            {/each}
                        </tr>
                    {/each}
                </tbody>
            </table>
        </div>
    {/if}
{/snippet}

<style>
    .tab-btn {
        color: #9ca3af;
        display: flex;
        align-items: center;
    }
    
    .tab-btn:hover {
        background: rgba(37, 106, 244, 0.1);
        color: #ffffff;
    }
    
    .tab-btn.active {
        background: linear-gradient(135deg, #256af4 0%, #1e50b8 100%);
        color: #ffffff;
        box-shadow: 0 2px 8px rgba(37, 106, 244, 0.3);
    }
    
    .status-bar.success {
        background: linear-gradient(90deg, rgba(0, 184, 163, 0.15) 0%, transparent 100%);
        color: #00b8a3;
        border-left: 3px solid #00b8a3;
    }
    
    .status-bar.error {
        background: linear-gradient(90deg, rgba(255, 55, 95, 0.15) 0%, transparent 100%);
        color: #ff375f;
        border-left: 3px solid #ff375f;
    }
    
    .data-table tr.even {
        background: rgba(30, 35, 41, 0.5);
    }
    
    .table-wrapper {
        background: rgba(16, 22, 34, 0.5);
    }
    
    .compare-grid {
        min-height: 200px;
    }
    
    /* Custom scrollbar */
    .panel-content::-webkit-scrollbar {
        width: 6px;
        height: 6px;
    }
    
    .panel-content::-webkit-scrollbar-track {
        background: transparent;
    }
    
    .panel-content::-webkit-scrollbar-thumb {
        background: #3b4a5c;
        border-radius: 3px;
    }
    
    .panel-content::-webkit-scrollbar-thumb:hover {
        background: #4b5a6c;
    }
    
    .table-wrapper::-webkit-scrollbar {
        height: 4px;
    }
    
    .table-wrapper::-webkit-scrollbar-track {
        background: transparent;
    }
    
    .table-wrapper::-webkit-scrollbar-thumb {
        background: #3b4a5c;
        border-radius: 2px;
    }
</style>
