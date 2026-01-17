<script lang="ts">
  export let question: { difficulty?: string; tags?: string[] };
</script>

<div class="bg-surface-dark rounded-xl p-4 space-y-4">
  <div>
    <h3 class="font-semibold text-slate-200">Difficulty</h3>
    <div class="mt-2">
      <span class="inline-block px-2.5 py-1 rounded-md text-sm bg-gray-800 text-gray-300">{question.difficulty ?? 'Unknown'}</span>
    </div>
  </div>

  <div>
    <h3 class="font-semibold text-slate-200">Tags</h3>
    <div class="mt-2 flex flex-wrap gap-2">
      {#if question.tags && question.tags.length > 0}
        {#each question.tags as tag}
          <span class="text-sm px-2 py-1 bg-gray-800 text-gray-300 rounded">{tag}</span>
        {/each}
      {:else}
        <span class="text-sm text-gray-500">No tags</span>
      {/if}
    </div>
  </div>

</div>
