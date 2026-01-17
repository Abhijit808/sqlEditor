<script lang="ts">
  export let question: { name: string; difficulty?: string; tags?: string[] };
</script>

<div class="bg-surface-dark rounded-xl p-6">
  <div class="flex items-start justify-between gap-4">
    <h1 class="text-2xl md:text-3xl font-semibold text-slate-200">{question.name}</h1>
    {#if question.difficulty}
      <span class="px-2.5 py-1 rounded-md bg-gray-800 text-gray-300 text-sm">{question.difficulty}</span>
    {/if}
  </div>
  {#if question.tags && question.tags.length}
    <div class="mt-3 flex flex-wrap gap-2">
      {#each question.tags as tag}
        <span class="text-xs px-2 py-1 bg-gray-800 text-gray-300 rounded">{tag}</span>
      {/each}
    </div>
  {/if}
</div>
