<script lang="ts">
    // Profile header with avatar and user details
    interface Props {
        firstName: string;
        lastName: string;
        username: string;
        avatarUrl: string;
        onEditClick: () => void;
    }

    let { firstName, lastName, username, avatarUrl, onEditClick }: Props = $props();
</script>

<div class="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 bg-surface-dark rounded-2xl border border-border-dark">
    <!-- Avatar with edit overlay -->
    <div class="relative group">
        <div class="size-32 rounded-full overflow-hidden ring-4 ring-primary/20 shadow-xl shadow-primary/10">
            <img 
                src={avatarUrl} 
                alt="{firstName} {lastName}" 
                class="size-full object-cover"
            />
        </div>
        <div class="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer" onclick={onEditClick}>
            <span class="material-symbols-outlined text-white text-2xl">photo_camera</span>
        </div>
    </div>

    <!-- User Info -->
    <div class="flex-1 text-center sm:text-left">
        <h1 class="text-3xl font-bold text-white mb-1">
            {firstName} {lastName}
        </h1>
        <p class="text-gray-400 text-lg mb-4">@{username}</p>
        
        <button 
            class="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/80 text-white font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-primary/20"
            onclick={onEditClick}
        >
            <span class="material-symbols-outlined text-[20px]">edit</span>
            Edit Profile
        </button>
    </div>
</div>
