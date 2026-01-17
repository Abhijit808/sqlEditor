<script lang="ts">
    import { onMount, onDestroy } from 'svelte';

    type ActiveView = 'editor' | 'schema' | 'run' | 'submit';

    let { activeView = 'editor', schema = null }: { activeView?: ActiveView; schema?: any } = $props();
    
    let editorContainer: HTMLDivElement;
    let schemaContainer: HTMLDivElement;
    let sqlEditor: any = null;
    let schemaEditor: any = null;
    let monacoModule: any = null;

    // Dummy schema to use as fallback when no schema is provided
    const dummySchema = {
        tables: [
            {
                name: "users",
                columns: [
                    { name: "id", type: "INT", primaryKey: true },
                    { name: "email", type: "VARCHAR(255)", nullable: false },
                    { name: "name", type: "VARCHAR(100)", nullable: true },
                    { name: "created_at", type: "TIMESTAMP", default: "CURRENT_TIMESTAMP" }
                ]
            },
            {
                name: "orders",
                columns: [
                    { name: "id", type: "INT", primaryKey: true },
                    { name: "user_id", type: "INT", foreignKey: "users.id" },
                    { name: "total", type: "DECIMAL(10,2)", nullable: false },
                    { name: "status", type: "VARCHAR(50)", default: "'pending'" },
                    { name: "created_at", type: "TIMESTAMP", default: "CURRENT_TIMESTAMP" }
                ]
            },
            {
                name: "products",
                columns: [
                    { name: "id", type: "INT", primaryKey: true },
                    { name: "name", type: "VARCHAR(255)", nullable: false },
                    { name: "price", type: "DECIMAL(10,2)", nullable: false },
                    { name: "stock", type: "INT", default: "0" }
                ]
            }
        ]
    };

    // Format schema as readable JSON string
    function formatSchema(schemaData: any): string {
        // Use dummy schema if no schema provided
        const dataToFormat = schemaData || dummySchema;
        return JSON.stringify(dataToFormat, null, 2);
    }

    onMount(async () => {
        // Dynamically import monaco-editor
        monacoModule = await import('monaco-editor');
        
        // Create SQL editor
        if (editorContainer) {
            sqlEditor = monacoModule.editor.create(editorContainer, {
                value: '-- Write your SQL query here\n\nSELECT * FROM users;\n',
                language: 'sql',
                theme: 'vs-dark',
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 16, bottom: 16 },
            });
        }
        
        // Create Schema viewer (read-only JSON editor)
        if (schemaContainer) {
            schemaEditor = monacoModule.editor.create(schemaContainer, {
                value: formatSchema(schema),
                language: 'json',
                theme: 'vs-dark',
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                wordWrap: 'on',
                padding: { top: 16, bottom: 16 },
            });
        }
    });

    // Cleanup on destroy
    onDestroy(() => {
        sqlEditor?.dispose();
        schemaEditor?.dispose();
    });

    // Update schema editor when schema prop changes
    $effect(() => {
        if (schemaEditor && schema) {
            schemaEditor.setValue(formatSchema(schema));
        }
    });
</script>

<div class="editor-wrapper h-[50vh] w-full bg-surface-dark rounded-xl overflow-hidden shadow-lg shadow-black/30">
    <!-- SQL Editor - shown when 'editor' tab is active -->
    <div 
        class="h-full w-full"
        class:hidden={activeView !== 'editor'}
        bind:this={editorContainer}
    ></div>
    
    <!-- Schema Viewer - shown when 'schema' tab is active -->
    <div 
        class="h-full w-full"
        class:hidden={activeView !== 'schema'}
        bind:this={schemaContainer}
    ></div>
    
    <!-- Run tab placeholder -->
    {#if activeView === 'run'}
        <div class="h-full w-full flex items-center justify-center text-gray-400">
            <div class="text-center">
                <span class="material-symbols-outlined text-[48px] mb-2">play_circle</span>
                <p>Click "Run" in the editor to execute your query</p>
            </div>
        </div>
    {/if}
    
    <!-- Submit tab placeholder -->
    {#if activeView === 'submit'}
        <div class="h-full w-full flex items-center justify-center text-gray-400">
            <div class="text-center">
                <span class="material-symbols-outlined text-[48px] mb-2">send</span>
                <p>Submit your solution when ready</p>
            </div>
        </div>
    {/if}
</div>

<style>
    .hidden {
        display: none;
    }
    
    .editor-wrapper {
        border: 1px solid rgba(255, 255, 255, 0.1);
    }
</style>