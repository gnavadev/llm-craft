import { useState, useRef, useEffect } from 'react';
import { useChatStore } from '../../stores/chatStore';
import { useProjectStore } from '../../stores/projectStore';
import { sendChatRequest } from '../../llm/client';
import { extractInstructions } from '../../llm/jsonSanitizer';

export default function ChatPanel() {
    const messages = useChatStore((s) => s.messages);
    const isStreaming = useChatStore((s) => s.isStreaming);
    const pendingInstructions = useChatStore((s) => s.pendingInstructions);
    const pendingImage = useChatStore((s) => s.pendingImage);
    const addUserMessage = useChatStore((s) => s.addUserMessage);
    const addAssistantMessage = useChatStore((s) => s.addAssistantMessage);
    const appendToLastAssistant = useChatStore((s) => s.appendToLastAssistant);
    const setStreaming = useChatStore((s) => s.setStreaming);
    const setPendingInstructions = useChatStore((s) => s.setPendingInstructions);
    const setPendingImage = useChatStore((s) => s.setPendingImage);
    const addInstructions = useProjectStore((s) => s.addInstructions);

    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) return;

        // Max 10MB
        if (file.size > 10 * 1024 * 1024) return;

        const reader = new FileReader();
        reader.onload = (ev) => {
            const dataUrl = ev.target?.result as string;
            setPendingImage(dataUrl);
        };
        reader.readAsDataURL(file);

        // Reset input so re-selecting the same file works
        e.target.value = '';
    }

    function handlePaste(e: React.ClipboardEvent) {
        const items = e.clipboardData?.items;
        if (!items) return;

        for (const item of items) {
            if (item.type.startsWith('image/')) {
                const file = item.getAsFile();
                if (!file) continue;

                const reader = new FileReader();
                reader.onload = (ev) => {
                    const dataUrl = ev.target?.result as string;
                    setPendingImage(dataUrl);
                };
                reader.readAsDataURL(file);
                break;
            }
        }
    }

    async function handleSend() {
        const text = input.trim();
        if ((!text && !pendingImage) || isStreaming) return;

        const imageToSend = pendingImage || undefined;
        setInput('');
        addUserMessage(text || '(image attached)', imageToSend);

        // Create a placeholder assistant message
        setStreaming(true);
        addAssistantMessage('');

        await sendChatRequest(
            [...useChatStore.getState().messages.slice(0, -1)], // exclude the empty placeholder
            // onChunk
            (chunk) => {
                appendToLastAssistant(chunk);
            },
            // onDone
            (fullResponse) => {
                setStreaming(false);
                const parsed = extractInstructions(fullResponse);
                if (parsed) {
                    setPendingInstructions(parsed);
                }
            },
            // onError
            (error) => {
                setStreaming(false);
                appendToLastAssistant(`\n\n⚠️ ${error}`);
            }
        );
    }

    function handleApply() {
        if (pendingInstructions) {
            addInstructions(pendingInstructions);
            setPendingInstructions(null);
        }
    }

    function handleKeyDown(e: React.KeyboardEvent) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    }

    return (
        <div className="sidebar right-sidebar">
            <div className="sidebar-header">
                <h2>AI Architect</h2>
                <div className="status-dot" data-active={!isStreaming} />
            </div>

            <div className="chat-messages">
                {messages.length === 0 && (
                    <div className="empty-state">
                        <p>🏰 Ask me to build something!</p>
                        <p className="hint">Try: "Build a medieval castle"</p>
                        <p className="hint">📷 Attach an image as inspiration</p>
                    </div>
                )}

                {messages.map((msg) => (
                    <div key={msg.id} className={`chat-message ${msg.role}`}>
                        {msg.imageData && (
                            <div className="message-image">
                                <img src={msg.imageData} alt="Attached reference" />
                            </div>
                        )}
                        <div className="message-content">
                            {msg.content || (isStreaming ? '...' : '')}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Apply button */}
            {pendingInstructions && (
                <div className="apply-bar">
                    <button className="btn btn-apply" onClick={handleApply}>
                        ✨ Apply {pendingInstructions.length} instruction{pendingInstructions.length > 1 ? 's' : ''} to build
                    </button>
                </div>
            )}

            {/* Pending image preview */}
            {pendingImage && (
                <div className="pending-image-bar">
                    <img src={pendingImage} alt="Pending upload" className="pending-image-thumb" />
                    <span className="pending-image-label">Image attached</span>
                    <button className="btn pending-image-remove" onClick={() => setPendingImage(null)}>×</button>
                </div>
            )}

            <div className="chat-input-area">
                <button
                    className="btn btn-image-upload"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isStreaming}
                    title="Attach image as reference / inspiration"
                >
                    📷
                </button>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleImageUpload}
                />
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onPaste={handlePaste}
                    placeholder="Describe what to build..."
                    rows={2}
                    disabled={isStreaming}
                />
                <button
                    className="btn btn-send"
                    onClick={handleSend}
                    disabled={isStreaming || (!input.trim() && !pendingImage)}
                >
                    {isStreaming ? '⏳' : '▶'}
                </button>
            </div>
        </div>
    );
}
