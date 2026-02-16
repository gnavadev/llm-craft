import { useRef, useState } from 'react';
import { useProjectStore } from '../../stores/projectStore';
import { useSettingsStore } from '../../stores/settingsStore';
import { saveProject, loadProject } from '../../export/aicube';
import { copySetblockToClipboard, downloadMcfunction } from '../../export/setblock';
import { parseLitematic } from '../../import/litematic';
import { toFillInstructions, toJsonLines, toBlockSummary, toLlmSchematicJson } from '../../import/toJsonLines';
import { generateBlueprintSlices, saveBlueprintToStorage } from '../../import/blueprints';
import { recomputeWorld } from '../../engine/instructionProcessor';

export default function BottomBar() {
    const blockCount = useProjectStore((s) => s.blockCount);
    const projectName = useProjectStore((s) => s.projectName);
    const setProjectName = useProjectStore((s) => s.setProjectName);
    const clearAll = useProjectStore((s) => s.clearAll);
    const toggleSettings = useSettingsStore((s) => s.toggleSettings);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const litematicInputRef = useRef<HTMLInputElement>(null);
    const [importing, setImporting] = useState(false);

    async function handleLoad() {
        fileInputRef.current?.click();
    }

    async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            await loadProject(file);
        }
    }

    function handleImportLitematic() {
        litematicInputRef.current?.click();
    }

    async function handleLitematicChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        setImporting(true);
        try {
            const buffer = await file.arrayBuffer();
            const { meta, blocks } = parseLitematic(buffer);

            // Convert to fill instructions and load
            const instructions = toFillInstructions(blocks);
            const store = useProjectStore.getState();
            store.clearAll();
            store.setProjectName(meta.name || file.name.replace('.litematic', ''));
            store.loadInstructions(instructions);

            // Persist schematic metadata for LLM context
            store.setImportedSchematic(toLlmSchematicJson(meta, blocks));

            // Generate blueprint slices from the world state and save to localStorage
            const world = recomputeWorld(instructions);
            const blueprint = generateBlueprintSlices(world, meta.name || file.name.replace('.litematic', ''));
            saveBlueprintToStorage(blueprint);
            console.log(`Blueprint saved: ${blueprint.slices.length} layer slices for LLM context`);

            // Log JSON lines and summary to console for LLM context use
            console.log('─── Litematic Import Summary ───');
            console.log(toBlockSummary(blocks));
            console.log('─── JSON Lines (for LLM context) ───');
            console.log(toJsonLines(blocks));
            console.log(`Imported ${meta.name}: ${instructions.length} block types, ${blockCount} total blocks`);
        } catch (err) {
            console.error('Failed to import .litematic file:', err);
            alert(`Failed to import litematic: ${err instanceof Error ? err.message : 'Unknown error'}`);
        } finally {
            setImporting(false);
            // Reset the input so the same file can be re-imported
            if (litematicInputRef.current) {
                litematicInputRef.current.value = '';
            }
        }
    }

    return (
        <div className="bottom-bar">
            <div className="bar-left">
                <input
                    className="project-name-input"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    title="Project name"
                />
                <span className="bar-stat">
                    {blockCount.toLocaleString()} blocks
                </span>
            </div>

            <div className="bar-center">
                <button className="btn btn-bar" onClick={saveProject} title="Save Project">
                    💾 Save
                </button>
                <button className="btn btn-bar" onClick={handleLoad} title="Load Project">
                    📂 Load
                </button>
                <button
                    className="btn btn-bar"
                    onClick={handleImportLitematic}
                    title="Import .litematic schematic"
                    disabled={importing}
                >
                    {importing ? '⏳ Importing...' : '📥 Import'}
                </button>
                <button className="btn btn-bar" onClick={copySetblockToClipboard} title="Copy /setblock commands">
                    📋 Commands
                </button>
                <button className="btn btn-bar" onClick={downloadMcfunction} title="Download .mcfunction">
                    ⬇️ Export
                </button>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".aicube,.json"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                />
                <input
                    ref={litematicInputRef}
                    type="file"
                    accept=".litematic"
                    style={{ display: 'none' }}
                    onChange={handleLitematicChange}
                />
            </div>

            <div className="bar-right">
                <button className="btn btn-bar" onClick={clearAll} title="Clear All">
                    🗑️
                </button>
                <button className="btn btn-bar" onClick={toggleSettings} title="Settings">
                    ⚙️
                </button>
            </div>
        </div>
    );
}
