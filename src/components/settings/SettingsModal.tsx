import { useSettingsStore, PROVIDER_PRESETS } from '../../stores/settingsStore';
import type { LlmProvider } from '../../stores/settingsStore';

const providerKeys = Object.keys(PROVIDER_PRESETS) as LlmProvider[];

export default function SettingsModal() {
    const showSettings = useSettingsStore((s) => s.showSettings);
    const toggleSettings = useSettingsStore((s) => s.toggleSettings);
    const provider = useSettingsStore((s) => s.provider);
    const llmEndpoint = useSettingsStore((s) => s.llmEndpoint);
    const llmModel = useSettingsStore((s) => s.llmModel);
    const apiKey = useSettingsStore((s) => s.apiKey);
    const setProvider = useSettingsStore((s) => s.setProvider);
    const setLlmEndpoint = useSettingsStore((s) => s.setLlmEndpoint);
    const setLlmModel = useSettingsStore((s) => s.setLlmModel);
    const setApiKey = useSettingsStore((s) => s.setApiKey);

    const preset = PROVIDER_PRESETS[provider];

    if (!showSettings) return null;

    return (
        <div className="modal-overlay" onClick={toggleSettings}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Settings</h2>
                    <button className="modal-close" onClick={toggleSettings}>×</button>
                </div>

                <div className="modal-body">
                    <div className="settings-section">
                        <h3>LLM Provider</h3>

                        <div className="provider-grid">
                            {providerKeys.map((key) => (
                                <button
                                    key={key}
                                    className={`btn provider-btn ${provider === key ? 'active' : ''}`}
                                    onClick={() => setProvider(key)}
                                >
                                    {PROVIDER_PRESETS[key].label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* API Key (for providers that need it) */}
                    {preset.requiresKey && (
                        <div className="settings-section">
                            <h3>API Key</h3>
                            <div className="param-row">
                                <label>{preset.label} API Key</label>
                                <input
                                    type="password"
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                    placeholder={`Enter your ${preset.label} API key...`}
                                />
                            </div>
                            {provider === 'gemini' && (
                                <p className="hint">
                                    Get a free API key at <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">aistudio.google.com/apikey</a>
                                </p>
                            )}
                        </div>
                    )}

                    <div className="settings-section">
                        <h3>Model</h3>

                        {/* Model selector — preset list + custom input */}
                        <div className="param-row">
                            <label>Select Model</label>
                            {preset.models.length > 0 ? (
                                <select value={llmModel} onChange={(e) => setLlmModel(e.target.value)}>
                                    {preset.models.map((m) => (
                                        <option key={m} value={m}>{m}</option>
                                    ))}
                                    {!preset.models.includes(llmModel) && (
                                        <option value={llmModel}>{llmModel} (custom)</option>
                                    )}
                                </select>
                            ) : (
                                <input
                                    type="text"
                                    value={llmModel}
                                    onChange={(e) => setLlmModel(e.target.value)}
                                    placeholder="Enter model name"
                                />
                            )}
                        </div>

                        {/* Or type custom */}
                        <div className="param-row">
                            <label>Custom Model Name</label>
                            <input
                                type="text"
                                value={llmModel}
                                onChange={(e) => setLlmModel(e.target.value)}
                                placeholder="Or type a custom model name..."
                            />
                        </div>
                    </div>

                    <div className="settings-section">
                        <h3>Endpoint</h3>
                        <div className="param-row">
                            <label>API Endpoint URL</label>
                            <input
                                type="text"
                                value={llmEndpoint}
                                onChange={(e) => setLlmEndpoint(e.target.value)}
                                placeholder="https://..."
                            />
                        </div>

                        {provider === 'ollama' && (
                            <p className="hint">
                                Make sure Ollama is running: <code>ollama serve</code>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
