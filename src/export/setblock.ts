import { useProjectStore } from '../stores/projectStore';

/**
 * Generate /setblock commands for every block in the world.
 */
export function generateSetblockCommands(): string {
    const { world } = useProjectStore.getState();
    const lines: string[] = [];

    for (const [pos, block] of world.entries()) {
        lines.push(`/setblock ${pos[0]} ${pos[1]} ${pos[2]} minecraft:${block}`);
    }

    return lines.join('\n');
}

/**
 * Copy setblock commands to clipboard.
 */
export async function copySetblockToClipboard(): Promise<void> {
    const commands = generateSetblockCommands();
    await navigator.clipboard.writeText(commands);
}

/**
 * Download setblock commands as a .mcfunction file.
 */
export function downloadMcfunction(): void {
    const { projectName } = useProjectStore.getState();
    const commands = generateSetblockCommands();
    const blob = new Blob([commands], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName.replace(/\s+/g, '_').toLowerCase()}.mcfunction`;
    a.click();
    URL.revokeObjectURL(url);
}
