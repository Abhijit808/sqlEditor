<script lang="ts">
    // Modal for editing profile information
    interface Props {
        firstName: string;
        lastName: string;
        username: string;
        avatarUrl: string;
        onSave: (data: { firstName: string; lastName: string; username: string; avatarUrl: string }) => void;
        onClose: () => void;
    }

    let { firstName, lastName, username, avatarUrl, onSave, onClose }: Props = $props();

    // Local state for form fields (using $state, not $derived, since we need to mutate them)
    // We intentionally capture initial values - this is an edit form pattern
    // svelte-ignore state_referenced_locally
    let editFirstName = $state(firstName);
    // svelte-ignore state_referenced_locally
    let editLastName = $state(lastName);
    // svelte-ignore state_referenced_locally
    let editUsername = $state(username);
    // svelte-ignore state_referenced_locally
    let editAvatarUrl = $state(avatarUrl);
    
    // File input reference
    let fileInput: HTMLInputElement | null = $state(null);

    function handleFileChange(e: Event) {
        const target = e.target as HTMLInputElement;
        const file = target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = event.target?.result;
                if (typeof result === 'string') {
                    editAvatarUrl = result;
                }
            };
            reader.readAsDataURL(file);
        }
    }

    function handleSave() {
        onSave({
            firstName: editFirstName,
            lastName: editLastName,
            username: editUsername,
            avatarUrl: editAvatarUrl
        });
    }

    function handleKeydown(e: KeyboardEvent) {
        if (e.key === 'Escape') {
            onClose();
        }
    }
</script>

<svelte:window on:keydown={handleKeydown} />

<!-- Backdrop -->
<div 
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    onclick={onClose}
    onkeydown={(e) => e.key === 'Enter' && onClose()}
    role="dialog"
    aria-modal="true"
    tabindex="-1"
>
    <!-- Modal -->
    <div 
        class="bg-surface-dark border border-border-dark rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95 duration-200"
        onclick={(e) => e.stopPropagation()}
    >
        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-border-dark">
            <h2 class="text-xl font-bold text-white">Edit Profile</h2>
            <button 
                class="size-9 flex items-center justify-center rounded-lg hover:bg-gray-800 transition-colors text-gray-400"
                onclick={onClose}
            >
                <span class="material-symbols-outlined">close</span>
            </button>
        </div>

        <!-- Body -->
        <div class="p-6 space-y-5">
            <!-- Avatar -->
            <div class="flex flex-col items-center gap-4">
                <div class="relative group">
                    <div class="size-24 rounded-full overflow-hidden ring-4 ring-primary/20">
                        <img 
                            src={editAvatarUrl} 
                            alt="Profile preview" 
                            class="size-full object-cover"
                        />
                    </div>
                    <!-- Upload overlay -->
                    <button
                        type="button"
                        class="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        onclick={() => fileInput?.click()}
                    >
                        <span class="material-symbols-outlined text-white text-2xl">photo_camera</span>
                    </button>
                </div>
                
                <!-- Hidden file input -->
                <input 
                    type="file"
                    accept="image/*"
                    class="hidden"
                    bind:this={fileInput}
                    onchange={handleFileChange}
                />
                
                <!-- Upload button -->
                <button
                    type="button"
                    class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 border border-primary/30 hover:border-primary/50 rounded-lg transition-colors"
                    onclick={() => fileInput?.click()}
                >
                    <span class="material-symbols-outlined text-lg">upload</span>
                    Upload Photo
                </button>
                
                <!-- Or enter URL -->
                <div class="w-full">
                    <label class="block text-sm font-medium text-gray-400 mb-2">Or enter Avatar URL</label>
                    <input 
                        type="text"
                        bind:value={editAvatarUrl}
                        class="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-0 rounded-lg py-2.5 px-4 text-sm text-white placeholder-gray-500 transition-colors"
                        placeholder="Enter avatar URL..."
                    />
                </div>
            </div>

            <!-- First Name -->
            <div>
                <label class="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                <input 
                    type="text"
                    bind:value={editFirstName}
                    class="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-0 rounded-lg py-2.5 px-4 text-sm text-white placeholder-gray-500 transition-colors"
                    placeholder="Enter first name..."
                />
            </div>

            <!-- Last Name -->
            <div>
                <label class="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                <input 
                    type="text"
                    bind:value={editLastName}
                    class="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-0 rounded-lg py-2.5 px-4 text-sm text-white placeholder-gray-500 transition-colors"
                    placeholder="Enter last name..."
                />
            </div>

            <!-- Username -->
            <div>
                <label class="block text-sm font-medium text-gray-400 mb-2">Username</label>
                <div class="relative">
                    <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">@</span>
                    <input 
                        type="text"
                        bind:value={editUsername}
                        class="w-full bg-background-dark border border-border-dark focus:border-primary focus:ring-0 rounded-lg py-2.5 pl-8 pr-4 text-sm text-white placeholder-gray-500 transition-colors"
                        placeholder="Enter username..."
                    />
                </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="flex items-center justify-end gap-3 p-6 border-t border-border-dark">
            <button 
                class="px-5 py-2.5 text-gray-400 hover:text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
                onclick={onClose}
            >
                Cancel
            </button>
            <button 
                class="px-5 py-2.5 bg-primary hover:bg-primary/80 text-white font-semibold rounded-lg transition-all shadow-lg shadow-primary/20"
                onclick={handleSave}
            >
                Save Changes
            </button>
        </div>
    </div>
</div>
