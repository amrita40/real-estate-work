import { useEffect, useRef, useState } from 'react';
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi';
import './ChatWidget.css';

const chatApiUrl = import.meta.env.VITE_CHAT_API_URL || '/chat';

const initialMessages = [
  {
    id: 'welcome',
    role: 'assistant',
    content: 'Hi! I can help you find a place. Tell me your city, budget, or preferred number of bedrooms.',
    results: [],
  },
];

const suggestions = [
  'Apartments under $1200 in New York',
  '2 bedrooms in Austin',
];

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  async function sendMessage(message = input) {
    const text = message.trim();
    if (!text || isSending) return;

    setInput('');
    setMessages((currentMessages) => [
      ...currentMessages,
      { id: `${Date.now()}-user`, role: 'user', content: text, results: [] },
    ]);
    setIsSending(true);

    try {
      const response = await fetch(chatApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      if (!response.headers.get('content-type')?.includes('json')) {
        throw new Error(
          'The chat endpoint returned a webpage instead of JSON. Set VITE_CHAT_API_URL to the deployed chat API URL.'
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'The chat request could not be completed.');
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: `${Date.now()}-assistant`,
          role: 'assistant',
          content: data.reply,
          results: Array.isArray(data.results) ? data.results : [],
        },
      ]);
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'Unknown error';
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: `${Date.now()}-error`,
          role: 'assistant',
          content: `I couldn't reach the property search service. Make sure the chat API is running and try again. (${detail})`,
          results: [],
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  return (
    <div className="property-chat">
      {isOpen && (
        <section
          className="property-chat__panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="property-chat-title"
        >
          <header className="property-chat__header">
            <div className="property-chat__avatar" aria-hidden="true">L</div>
            <div className="property-chat__heading">
              <h2 id="property-chat-title">Property assistant</h2>
              <span><i /> Here to help you find a home</span>
            </div>
            <button
              className="property-chat__close"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close property assistant"
            >
              <FiX size={20} />
            </button>
          </header>

          <div className="property-chat__messages" aria-live="polite">
            {messages.map((message) => (
              <div
                className={`property-chat__message property-chat__message--${message.role}`}
                key={message.id}
              >
                <p>{message.content}</p>
                {message.results.length > 0 && (
                  <div className="property-chat__results">
                    {message.results.map((property) => (
                      <article className="property-chat__result" key={property.id}>
                        <div>
                          <strong>{property.bedrooms} bedroom apartment</strong>
                          <span>{property.city}</span>
                        </div>
                        <b>${property.price.toLocaleString()}<small>/mo</small></b>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {messages.length === 1 && (
              <div className="property-chat__suggestions">
                <span>Try asking</span>
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    disabled={isSending}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {isSending && (
              <div className="property-chat__typing" role="status" aria-label="Assistant is replying">
                <span />
                <span />
                <span />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="property-chat__form" onSubmit={handleSubmit}>
            <label className="property-chat__sr-only" htmlFor="property-chat-input">
              Ask about properties
            </label>
            <input
              id="property-chat-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about city, price, bedrooms..."
              maxLength={500}
              disabled={isSending}
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={isSending || !input.trim()}
            >
              <FiSend size={18} />
            </button>
          </form>
          <div className="property-chat__footnote">Property answers powered by LandLayer</div>
        </section>
      )}

      <button
        className="property-chat__launcher"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close property assistant' : 'Open property assistant'}
        aria-expanded={isOpen}
      >
        {isOpen ? <FiX size={24} /> : <FiMessageCircle size={24} />}
        {!isOpen && <span>Chat with us</span>}
      </button>
    </div>
  );
}

export default ChatWidget;
