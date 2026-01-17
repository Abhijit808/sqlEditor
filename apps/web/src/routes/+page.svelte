<script context="module" lang="ts">
    export const ssr = false;
</script>

<script lang="ts">
	import Hero from "../components/home/Hero.svelte";
	import RecentProblems from "../components/home/RecentProblems.svelte";
	import Sidebar from "../components/home/Sidebar.svelte";
	import StudyPlans from "../components/home/StudyPlans.svelte";

	import NavHeader from "../components/layoutComponents/NavHeader.svelte";

  
</script>

<div class="max-w-6xl mx-auto mt-8 px-4 overflow-y-scroll h-screen]">
    
    <main class="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 ">
        <section class="lg:col-span-2 space-y-4">
            <Hero />
            <StudyPlans />
            <RecentProblems />
        </section>

        <aside class="hidden lg:block">
            <Sidebar />
        </aside>
    </main>
</div>
<!-- 
<style lang="postcss"> 
    @import "tailwindcss";
    @custom-variant dark (&:where(.dark, .dark *)); 
    @reference "tailwindcss";  
    :global(html) {    
        background-color: theme(--color-gray-100);  
    }
</style> -->