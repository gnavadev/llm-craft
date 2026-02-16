import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { ChatMessage, BuildInstruction } from '../engine/types';

interface ChatState {
    messages: ChatMessage[];
    isStreaming: boolean;
    pendingInstructions: BuildInstruction[] | null;
    pendingImage: string | null; // base64 data URL of image queued for next message

    addUserMessage: (content: string, imageData?: string) => void;
    addAssistantMessage: (content: string, parsedInstructions?: BuildInstruction[]) => void;
    appendToLastAssistant: (chunk: string) => void;
    setStreaming: (streaming: boolean) => void;
    setPendingInstructions: (instrs: BuildInstruction[] | null) => void;
    setPendingImage: (image: string | null) => void;
    clearChat: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
    messages: [],
    isStreaming: false,
    pendingInstructions: null,
    pendingImage: null,

    addUserMessage: (content, imageData) => {
        const message: ChatMessage = {
            id: uuidv4(),
            role: 'user',
            content,
            timestamp: Date.now(),
            imageData,
        };
        set({ messages: [...get().messages, message], pendingImage: null });
    },

    addAssistantMessage: (content, parsedInstructions) => {
        const message: ChatMessage = {
            id: uuidv4(),
            role: 'assistant',
            content,
            timestamp: Date.now(),
            parsedInstructions,
        };
        set({
            messages: [...get().messages, message],
            pendingInstructions: parsedInstructions || null,
        });
    },

    appendToLastAssistant: (chunk) => {
        const messages = [...get().messages];
        const last = messages[messages.length - 1];
        if (last && last.role === 'assistant') {
            messages[messages.length - 1] = { ...last, content: last.content + chunk };
            set({ messages });
        }
    },

    setStreaming: (streaming) => {
        set({ isStreaming: streaming });
    },

    setPendingInstructions: (instrs) => {
        set({ pendingInstructions: instrs });
    },

    setPendingImage: (image) => {
        set({ pendingImage: image });
    },

    clearChat: () => {
        set({ messages: [], pendingInstructions: null, pendingImage: null, isStreaming: false });
    },
}));
