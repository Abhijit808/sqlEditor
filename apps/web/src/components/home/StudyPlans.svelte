<script lang="ts">
    type Plan = { 
        title: string; 
        subtitle: string; 
        count: number;
        imageUrl: string;
    };
    
    const plans: Plan[] = [
        { 
            title: 'SQL 50', 
            subtitle: 'Crack the top 50 SQL interview questions.', 
            count: 50,
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBoCZoFHomMpcH9GC6KFhKpoy1dGPpSyKf-FRey0Mut7xr7H7dk-wJESHbWIvW48_9EMiP8Gc1fsnix0MxKVujDPmtZezsQPB-EImc5oKeCEuHpcd8H_1MIIwVTXwcLfe-O5qVWqgMIaohVKB6rw5ARka534n2fucrUXGMNbP0Aumw5EuvvJNtyBNVtS3SzatD_-iwoB1dugyaFazWaLax1CDV-FVI0ztq7ArVTlbudvmDFViZ1D82aPHVekIunuykGna5SGepH7E'
        },
        { 
            title: 'Advanced Pandas', 
            subtitle: 'Master data manipulation with Python.', 
            count: 30,
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOTUZHZkFX19P13z0rril2d2Ma7RgvKYgYmOPPQRta_5td2CNY25XZ7bPYbm-plG6IuIumGdZY606Tnn2ZBVmqrfxKvIVSD_qpiNcfnR21KaYdWMRRlx2OcQBNUr51zrzgGp4cG_jGZenW37FyDaPF2N72HFDc11zeFY4veRw0hXTMs2xSPtqaggAf92O2WBlBH9kYiTeE33KGOLBBBiWgMq5a-U3JuWcogS2KSbQVH-tJ1qRyb2HzRqsLwLrzNX5adSDSPGrWDYc'
        },
        { 
            title: 'Database Design', 
            subtitle: 'Learn normalization and indexing strategies.', 
            count: 25,
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB99xfgWN_CLqLakE9Rntc3Vw0T_2NTTiX_iFMdH2gQ-urFDcESovg0ei6BhitMqkmlFUM1mwNTNhzHloVrkeVmGOxb68KuqmTU4fKSjb1dhb35BCo_zAyKXDHdpVkzP1T6mcQK_jVae8ElDhwLGnGXo4QPRmp0zFSaRNLL2oblVddyblZpmb8RTFKBW-0AUakKtwz1JDLPiyJ5dTI9-FAV1yaSh7YrT5vAGKDfNNrL7gc2hrGDOu-FcHyjSHJ5UYhrlypHRu1LnRQ'
        }
    ];
</script>

<section>
    <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-bold flex items-center gap-2">
            <span class="material-symbols-outlined text-primary">school</span>
            Study Plans
        </h2>
        <a class="text-primary text-sm font-medium hover:underline" href="/">View All</a>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        {#each plans as plan}
            <a class="group block relative bg-surface-dark border border-border-dark rounded-xl overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5" href="/">
                <div 
                    class="h-32 w-full bg-cover bg-center" 
                    style="background-image: url('{plan.imageUrl}');"
                ></div>
                <div class="p-4">
                    <h3 class="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{plan.title}</h3>
                    <p class="text-gray-400 text-sm mb-4">{plan.subtitle}</p>
                    <div class="flex items-center gap-2 text-xs text-gray-500">
                        <span class="material-symbols-outlined text-[16px]">list_alt</span>
                        {plan.count} Questions
                    </div>
                </div>
            </a>
        {/each}
    </div>
</section>
