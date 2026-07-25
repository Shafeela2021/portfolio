"use client";

import { FormEvent, useState } from 'react';

type Message = {
  role: 'user' | 'assistant';
  text: string;
};

export default function DigitalTwinChat() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Hello! I am Shafeela’s Digital Twin. Ask me about her career, expertise, and professional background.',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) return;

    const userMessage: Message = { role: 'user', text: trimmedQuestion };
    setMessages((current) => [...current, userMessage]);
    setQuestion('');
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmedQuestion }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data?.error || 'Unable to get a response from the chat service.');
        setMessages((current) => [
          ...current,
          { role: 'assistant', text: 'I’m sorry, I could not complete that request.' },
        ]);
      } else {
        setMessages((current) => [...current, { role: 'assistant', text: data.answer || 'No answer returned.' }]);
      }
    } catch (err) {
      setError('Network error while connecting to the chat service.');
      setMessages((current) => [
        ...current,
        { role: 'assistant', text: 'I’m sorry, there was a network issue.' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section section-slate">
      <div className="section-header">
        <span className="section-tag">Digital Twin</span>
        <h2>Ask the AI assistant about my career and expertise.</h2>
      </div>

      <div className="chat-panel">
        <div className="chat-intro">
          <p>Use the Digital Twin to ask career-focused questions and receive answers based on Shafeela’s professional experience and expertise.</p>
        </div>

        <div className="chat-window" aria-live="polite">
          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={`chat-message ${message.role}`}>
              <div className="chat-row">
                <span className="chat-badge">{message.role === 'user' ? 'You' : 'Digital Twin'}</span>
                <p>{message.text}</p>
              </div>
            </div>
          ))}
        </div>

        <form className="chat-form" onSubmit={handleSubmit}>
          <div className="chat-input-group">
            <label htmlFor="question">Your question</label>
            <textarea
              id="question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="What would you like to know about Shafeela’s experience and career path?"
              rows={2}
              disabled={loading}
            />
          </div>
          <div className="chat-actions">
            <button className="button button-primary" type="submit" disabled={loading}>
              {loading ? 'Thinking...' : 'Ask Digital Twin'}
            </button>
          </div>
          {error ? <p className="chat-error">{error}</p> : null}
        </form>
      </div>
    </section>
  );
}
