import type { ProjectFile } from '../engine/types';
import { useProjectStore } from '../stores/projectStore';

/**
 * Save the current project as a .aicube JSON file.
 */
export function saveProject(): void {
    const { projectName, instructions } = useProjectStore.getState();

    const project: ProjectFile = {
        meta: {
            name: projectName,
            created: Date.now(),
            version: '1.0',
        },
        settings: {
            palette: 'all',
            dimensions: [100, 100, 100],
        },
        instructions,
    };

    const json = JSON.stringify(project, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName.replace(/\s+/g, '_').toLowerCase()}.aicube`;
    a.click();
    URL.revokeObjectURL(url);
}

/**
 * Load a .aicube project file.
 */
export function loadProject(file: File): Promise<void> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const json = e.target?.result as string;
                const project: ProjectFile = JSON.parse(json);
                const store = useProjectStore.getState();
                store.setProjectName(project.meta.name);
                store.loadInstructions(project.instructions);
                resolve();
            } catch {
                reject(new Error('Invalid project file'));
            }
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsText(file);
    });
}

/**
 * Auto-save to localStorage (debounced).
 */
let autoSaveTimeout: number | null = null;

export function autoSave(): void {
    if (autoSaveTimeout) clearTimeout(autoSaveTimeout);
    autoSaveTimeout = window.setTimeout(() => {
        const { projectName, instructions } = useProjectStore.getState();
        const data = JSON.stringify({ projectName, instructions });
        localStorage.setItem('llm-craft-autosave', data);
    }, 1000);
}

/**
 * Restore from localStorage auto-save.
 */
export function restoreAutoSave(): boolean {
    const saved = localStorage.getItem('llm-craft-autosave');
    if (!saved) return false;
    try {
        const { projectName, instructions } = JSON.parse(saved);
        const store = useProjectStore.getState();
        store.setProjectName(projectName);
        store.loadInstructions(instructions);
        return true;
    } catch {
        return false;
    }
}
