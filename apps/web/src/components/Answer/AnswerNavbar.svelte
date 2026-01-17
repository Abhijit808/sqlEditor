
<script lang="ts">
	let { active,onclick } = $props();
    
	function setActive(view: 'editor' | 'schema' | 'run' | 'submit') {
		if (view === active) return;
		active = view;
		onclick(view);
	}
</script>

<nav class="flex items-center gap-2 bg-surface-dark rounded-md p-2">
	<button
		class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
		class:bg-yellow-800={active === 'editor'}
		class:text-yellow-300={active === 'editor'}
		class:bg-gray-800={active !== 'editor'}
		class:text-gray-300={active !== 'editor'}
		aria-pressed={active === 'editor'}
		onclick={() => setActive('editor')}
	>
		<span class="material-symbols-outlined text-[18px]">code</span>
		<span>Editor</span>
	</button>

	<button
		class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
		class:bg-yellow-800={active === 'schema'}
		class:text-yellow-300={active === 'schema'}
		class:bg-gray-800={active !== 'schema'}
		class:text-gray-300={active !== 'schema'}
		aria-pressed={active === 'schema'}
		onclick={() => setActive('schema')}
	>
		<span class="material-symbols-outlined text-[18px]">table_chart</span>
		<span>Schema</span>
	</button>
	<button
		class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
		class:bg-yellow-800={active === 'run'}
		class:text-yellow-300={active === 'run'}
		class:bg-gray-800={active !== 'run'}
		class:text-gray-300={active !== 'run'}
		aria-pressed={active === 'run'}
		onclick={() => setActive('run')}
	>
		<span class="material-symbols-outlined text-[18px]">play_arrow</span>
		<span>Run</span>
	</button>
	<button
		class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
		class:bg-yellow-800={active === 'submit'}
		class:text-yellow-300={active === 'submit'}
		class:bg-gray-800={active !== 'submit'}
		class:text-gray-300={active !== 'submit'}
		aria-pressed={active === 'submit'}
		onclick={() => setActive('submit')}
	>
		<span class="material-symbols-outlined text-[18px]">send</span>
		<span>submit</span>
	</button>
</nav>

