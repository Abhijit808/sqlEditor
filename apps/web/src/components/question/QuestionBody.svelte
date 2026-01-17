<script lang="ts">
  let question = $props();
</script>

<div class="bg-surface-dark rounded-xl p-6 prose max-w-none text-slate-200">
  <h2 class="text-lg font-medium mb-2 text-slate-100">Description</h2>
  <p>{question?.description}</p>

  <div class="mt-4">
    <h3 class="font-semibold mb-2 text-slate-100">Example</h3>
    <pre class="bg-gray-900 p-3 rounded overflow-auto text-sm text-slate-200"><code>Input: [-2,1,-3,4,-1,2,1,-5,4]
Output: 6 (subarray [4,-1,2,1])</code></pre>
  </div>
</div>
