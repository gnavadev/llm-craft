import type { ChatMessage } from '../engine/types';
import { useSettingsStore } from '../stores/settingsStore';
import { generateSystemPrompt } from './systemPrompt';

/**
 * Build the message content for the API.
 * For multimodal messages (with images), uses the OpenAI content_parts format
 * which Gemini's OpenAI-compatible endpoint also supports.
 */
function buildMessageContent(msg: ChatMessage): string | Array<{ type: string; text?: string; image_url?: { url: string } }> {
    if (msg.imageData && msg.role === 'user') {
        const parts: Array<{ type: string; text?: string; image_url?: { url: string } }> = [];
        // Add the image
        parts.push({
            type: 'image_url',
            image_url: { url: msg.imageData },
        });
        // Add the text
        if (msg.content) {
            parts.push({ type: 'text', text: msg.content });
        }
        return parts;
    }
    return msg.content;
}

/**
 * Send a chat completion request to any OpenAI-compatible endpoint
 * (Gemini, Ollama, OpenAI, or custom). Supports streaming and multimodal.
 */
export async function sendChatRequest(
    messages: ChatMessage[],
    onChunk: (chunk: string) => void,
    onDone: (fullResponse: string) => void,
    onError: (error: string) => void
): Promise<void> {
    const { llmEndpoint, llmModel, apiKey, provider } = useSettingsStore.getState();
    const systemPrompt = generateSystemPrompt();

    // Build API messages with multimodal support
    const apiMessages: Array<{ role: string; content: string | Array<{ type: string; text?: string; image_url?: { url: string } }> }> = [
        { role: 'system', content: systemPrompt },
        ...messages.map((m) => ({
            role: m.role,
            content: buildMessageContent(m),
        })),
    ];

    // Build headers
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    };

    if (apiKey && (provider === 'gemini' || provider === 'openai')) {
        headers['Authorization'] = `Bearer ${apiKey}`;
    }

    try {
        const response = await fetch(llmEndpoint, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                model: llmModel,
                messages: apiMessages,
                stream: true,
                temperature: 0.7,
            }),
        });

        if (!response.ok) {
            const errorBody = await response.text().catch(() => '');
            onError(`LLM Error ${response.status}: ${response.statusText}${errorBody ? ` — ${errorBody.slice(0, 200)}` : ''}`);
            return;
        }

        const reader = response.body?.getReader();
        if (!reader) {
            onError('No response body');
            return;
        }

        const decoder = new TextDecoder();
        let fullResponse = '';
        let buffer = '';

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            // Keep the last partial line in the buffer
            buffer = lines.pop() || '';

            for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed.startsWith('data:')) continue;
                const data = trimmed.slice(5).trim();
                if (data === '[DONE]') continue;

                try {
                    const parsed = JSON.parse(data);
                    const content = parsed.choices?.[0]?.delta?.content || '';
                    if (content) {
                        fullResponse += content;
                        onChunk(content);
                    }
                } catch {
                    // skip malformed SSE chunks
                }
            }
        }

        onDone(fullResponse);
    } catch (err) {
        const providerLabel = provider === 'gemini' ? 'Gemini API' : provider === 'ollama' ? 'Ollama' : provider;
        onError(
            `Connection failed: ${err instanceof Error ? err.message : 'Unknown error'}. ` +
            (provider === 'ollama'
                ? `Make sure Ollama is running at ${llmEndpoint}`
                : `Check your ${providerLabel} API key and endpoint settings.`)
        );
    }
}
