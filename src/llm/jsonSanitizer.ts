import { v4 as uuidv4 } from 'uuid';
import type { BuildInstruction } from '../engine/types';

/**
 * Valid operation types for validation.
 */
const VALID_OPS = new Set([
    'box', 'cylinder', 'sphere', 'fill', 'place', 'replace',
    'line', 'dome', 'walls', 'floor',
]);

/**
 * Extracts and validates a JSON array of BuildInstructions from
 * an LLM response that may contain markdown, explanatory text, etc.
 */
export function extractInstructions(response: string): BuildInstruction[] | null {
    // Strategy 1: Try to find JSON in a markdown code block
    const codeBlockRegex = /```(?:json)?\s*\n?([\s\S]*?)```/g;
    let match;

    while ((match = codeBlockRegex.exec(response)) !== null) {
        const candidate = match[1].trim();
        const result = tryParse(candidate);
        if (result) return result;
    }

    // Strategy 2: Try to find a raw JSON array
    const arrayStart = response.indexOf('[');
    const arrayEnd = response.lastIndexOf(']');
    if (arrayStart !== -1 && arrayEnd > arrayStart) {
        const candidate = response.substring(arrayStart, arrayEnd + 1);
        const result = tryParse(candidate);
        if (result) return result;
    }

    // Strategy 3: Try the entire response
    const result = tryParse(response.trim());
    if (result) return result;

    return null;
}

function tryParse(text: string): BuildInstruction[] | null {
    try {
        const parsed = JSON.parse(text);

        // Could be a single instruction or an array
        const arr = Array.isArray(parsed) ? parsed : [parsed];

        const validated: BuildInstruction[] = [];
        for (const item of arr) {
            if (typeof item !== 'object' || !item) continue;
            if (!VALID_OPS.has(item.op)) continue;

            // Ensure every instruction has an ID
            if (!item.id) {
                item.id = uuidv4();
            }

            validated.push(item as BuildInstruction);
        }

        return validated.length > 0 ? validated : null;
    } catch {
        return null;
    }
}
