<script lang="ts">
	import ProfileDropDown from "./NavComponents/ProfileDropDown.svelte";

    // Navigation header component with dark theme styling
    let showProfileDropdown = $state(false);
</script>

<header class="sticky top-0 z-50 w-full border-b border-border-dark bg-surface-dark shadow-sm">
    <div class="px-4 lg:px-8 h-16 flex items-center justify-between max-w-[1400px] mx-auto">
        <div class="flex items-center gap-8">
            <!-- Logo -->
            <a class="flex items-center gap-3 hover:opacity-80 transition-opacity" href="/">
                <div class="size-8 bg-linear-to-br from-primary to-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
                    <span class="material-symbols-outlined text-[20px]">database</span>
                </div>
                <span class="text-xl font-bold tracking-tight hidden sm:block text-white">QueryMaster</span>
            </a>
            <!-- Desktop Nav -->
            <nav class="hidden md:flex items-center gap-6">
                <a class="text-sm font-medium text-gray-300 hover:text-white transition-colors" href="/">Problems</a>
                <a class="text-sm font-medium text-gray-300 hover:text-white transition-colors" href="/">Contest</a>
                <a class="text-sm font-medium text-gray-300 hover:text-white transition-colors" href="/">Discuss</a>
                <a class="text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center gap-1" href="/">
                    <span class="material-symbols-outlined text-[18px]">terminal</span>
                    Playground
                </a>
            </nav>
        </div>
        <div class="flex items-center gap-4">
            <!-- Search -->
            <div class="hidden lg:flex items-center relative w-64 group">
                <span class="material-symbols-outlined absolute left-3 text-gray-400 text-[20px] group-focus-within:text-primary transition-colors">search</span>
                <input 
                    class="w-full bg-background-dark border-transparent focus:border-primary focus:ring-0 rounded-lg py-2 pl-10 pr-4 text-sm transition-all text-white placeholder-gray-500" 
                    placeholder="Search questions..." 
                    type="text"
                />
                <div class="absolute right-3 flex items-center pointer-events-none">
                    <span class="text-xs text-gray-500 border border-gray-600 rounded px-1.5 py-0.5">⌘K</span>
                </div>
            </div>
            <!-- Actions -->
            <div class="flex items-center gap-3">
                <button class="hidden sm:flex items-center gap-2 h-9 px-4 bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-sm font-bold rounded-lg shadow-lg shadow-orange-500/20 transition-all transform hover:scale-105">
                    <span class="material-symbols-outlined text-[18px]">diamond</span>
                    <span>Premium</span>
                </button>
                <button class="size-9 flex items-center justify-center rounded-lg hover:bg-gray-800 transition-colors text-gray-400 relative">
                    <span class="material-symbols-outlined text-[22px]">notifications</span>
                    <span class="absolute top-2 right-2.5 size-2 bg-danger rounded-full border-2 border-surface-dark"></span>
                </button>
                <div class="relative w-full">

                    <button class="size-9 rounded-full overflow-hidden border-2 border-transparent hover:border-primary transition-colors " onclick={() => showProfileDropdown = !showProfileDropdown}>
                        <img 
                        alt="User avatar profile " 
                        class="size-full object-cover" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAw3KCJV2vSlK_VQLwFRJkJ3Tispoz_ACC0SpJkOLJU-kNDJyJhnt0m7_-QlG6dsBHn69ipSh9CZQeHJEGmosL11WxjWRW5rFoNEVXmE5eS2anYVgFYA5YXxvKQAi2X7bWsdsoVx66QTC1co1Vi-6rsOkBlFaM83sgxwkpNLVFmHTZRckgqUvzZDFX3yMiS0zH06GCXO1Y15hJ-MvroI9vvbu_7bmbOl3InXXySi62EAcJvlhYbRvcWW5_htWIN-3-JtNSGHcyf_4"
                        />
                    </button>
                    {#if showProfileDropdown}
                    <ProfileDropDown/>
                    {/if}
                </div>
            </div>
        </div>
    </div>
</header>
