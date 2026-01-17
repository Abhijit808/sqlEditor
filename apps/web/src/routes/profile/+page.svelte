<script lang="ts">
    import ProfileHeader from '../../components/Profile/ProfileHeader.svelte';
    import ProfileStats from '../../components/Profile/ProfileStats.svelte';
    import SubmissionHeatmap from '../../components/Profile/SubmissionHeatmap.svelte';
    import SubmittedProblems from '../../components/Profile/SubmittedProblems.svelte';
    import ProfileEditModal from '../../components/Profile/ProfileEditModal.svelte';

    // User profile state
    let firstName = $state('Abhijit');
    let lastName = $state('Kumar');
    let username = $state('abhijit_k');
    let avatarUrl = $state('https://lh3.googleusercontent.com/aida-public/AB6AXuCAw3KCJV2vSlK_VQLwFRJkJ3Tispoz_ACC0SpJkOLJU-kNDJyJhnt0m7_-QlG6dsBHn69ipSh9CZQeHJEGmosL11WxjWRW5rFoNEVXmE5eS2anYVgFYA5YXxvKQAi2X7bWsdsoVx66QTC1co1Vi-6rsOkBlFaM83sgxwkpNLVFmHTZRckgqUvzZDFX3yMiS0zH06GCXO1Y15hJ-MvroI9vvbu_7bmbOl3InXXySi62EAcJvlhYbRvcWW5_htWIN-3-JtNSGHcyf_4');

    // Stats (mock data)
    const totalSolved = 156;
    const easySolved = 78;
    const mediumSolved = 52;
    const hardSolved = 26;
    const currentStreak = 12;

    // Modal state
    let showEditModal = $state(false);

    // Generate mock submission data for heatmap
    function generateMockSubmissions() {
        const submissions: { date: Date; count: number }[] = [];
        const today = new Date();
        
        for (let i = 0; i < 365; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            
            // Random chance of having submissions
            if (Math.random() > 0.4) {
                submissions.push({
                    date,
                    count: Math.floor(Math.random() * 8) + 1
                });
            }
        }
        return submissions;
    }

    const mockSubmissions = generateMockSubmissions();

    function handleEditClick() {
        showEditModal = true;
    }

    function handleSave(data: { firstName: string; lastName: string; username: string; avatarUrl: string }) {
        firstName = data.firstName;
        lastName = data.lastName;
        username = data.username;
        avatarUrl = data.avatarUrl;
        showEditModal = false;
    }

    function handleCloseModal() {
        showEditModal = false;
    }
</script>

<svelte:head>
    <title>{firstName} {lastName} - Profile | QueryMaster</title>
</svelte:head>

<div class="min-h-full bg-background-dark">
    <div class="max-w-4xl mx-auto py-8 px-4 space-y-6">
        <!-- Page Title -->
        <div class="flex items-center gap-3 mb-2">
            <span class="material-symbols-outlined text-primary text-3xl">account_circle</span>
            <h1 class="text-2xl font-bold text-white">My Profile</h1>
        </div>

        <!-- Profile Header -->
        <ProfileHeader 
            {firstName}
            {lastName}
            {username}
            {avatarUrl}
            onEditClick={handleEditClick}
        />

        <!-- Statistics -->
        <ProfileStats 
            {totalSolved}
            {easySolved}
            {mediumSolved}
            {hardSolved}
            {currentStreak}
        />

        <!-- Submission Heatmap -->
        <SubmissionHeatmap submissions={mockSubmissions} />
        <SubmittedProblems submissions={mockSubmissions} />
    </div>
</div>

<!-- Edit Modal -->
{#if showEditModal}
    <ProfileEditModal 
        {firstName}
        {lastName}
        {username}
        {avatarUrl}
        onSave={handleSave}
        onClose={handleCloseModal}
    />
{/if}
