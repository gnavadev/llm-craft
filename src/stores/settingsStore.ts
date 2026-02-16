import { create } from 'zustand';

export type LlmProvider = 'gemini' | 'ollama' | 'openai' | 'custom';

interface ProviderPreset {
    endpoint: string;
    models: string[];
    defaultModel: string;
    requiresKey: boolean;
    label: string;
}

export const PROVIDER_PRESETS: Record<LlmProvider, ProviderPreset> = {
    gemini: {
        endpoint: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
        models: ['gemini-3-flash-preview', 'gemini-2.5-flash-preview-05-20', 'gemini-2.5-pro-preview-05-06', 'gemini-2.0-flash', 'gemini-2.0-flash-lite'],
        defaultModel: 'gemini-3-flash-preview',
        requiresKey: true,
        label: 'Google Gemini',
    },
    ollama: {
        endpoint: 'http://localhost:11434/v1/chat/completions',
        models: ['llama3', 'mistral', 'codellama', 'deepseek-coder', 'gemma2'],
        defaultModel: 'llama3',
        requiresKey: false,
        label: 'Ollama (Local)',
    },
    openai: {
        endpoint: 'https://api.openai.com/v1/chat/completions',
        models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'o3-mini'],
        defaultModel: 'gpt-4o-mini',
        requiresKey: true,
        label: 'OpenAI',
    },
    custom: {
        endpoint: '',
        models: [],
        defaultModel: '',
        requiresKey: false,
        label: 'Custom Endpoint',
    },
};

interface SettingsState {
    provider: LlmProvider;
    llmEndpoint: string;
    llmModel: string;
    apiKey: string;
    palette: string;
    showSettings: boolean;

    setProvider: (provider: LlmProvider) => void;
    setLlmEndpoint: (endpoint: string) => void;
    setLlmModel: (model: string) => void;
    setApiKey: (key: string) => void;
    setPalette: (palette: string) => void;
    toggleSettings: () => void;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
    provider: 'gemini',
    llmEndpoint: PROVIDER_PRESETS.gemini.endpoint,
    llmModel: PROVIDER_PRESETS.gemini.defaultModel,
    apiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
    palette: 'all',
    showSettings: false,

    setProvider: (provider) => {
        const preset = PROVIDER_PRESETS[provider];
        set({
            provider,
            llmEndpoint: preset.endpoint || get().llmEndpoint,
            llmModel: preset.defaultModel || get().llmModel,
        });
    },
    setLlmEndpoint: (endpoint) => set({ llmEndpoint: endpoint }),
    setLlmModel: (model) => set({ llmModel: model }),
    setApiKey: (key) => set({ apiKey: key }),
    setPalette: (palette) => set({ palette }),
    toggleSettings: () => set({ showSettings: !get().showSettings }),
}));
