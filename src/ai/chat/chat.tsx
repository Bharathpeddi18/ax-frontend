import { FormEvent, useEffect, useRef, useState } from 'react';
import Icon from '@/assets/icons';
import AXButton from '@/ax-reusable-components/ax-button/ax-button';
import AXCard from '@/ax-reusable-components/ax-card/ax-card';
import AXInputText from '@/ax-reusable-components/ax-input/ax-input-text/ax-input-text';
import { serviceAskAi } from './service';
import { ChatMessage } from './types';
import './chat.css';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    sender: 'ai',
    text: 'Hi! Ask me anything about the school portal.',
  },
];

/** Floating, mobile-responsive AI assistant chat widget. */
export const Chat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isSending]);

  const validateQuestion = (rawInput: string): string | null => {
    const question = rawInput.trim();
    if (question.length === 0) {
      setHasError(true);
      setErrorMessage('Please enter a question.');
      return null;
    }

    setHasError(false);
    setErrorMessage('');
    return question;
  };

  const handleSend = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    const question = validateQuestion(inputValue);
    if (!question) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: question,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsSending(true);

    try {
      const answer = await serviceAskAi(question);
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: answer || 'No response received.',
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      const errText =
        error instanceof Error && error.message
          ? error.message
          : 'Failed to get a response. Please try again.';
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          text: errText,
          isError: true,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="ax-ai-chat-root">
      {isOpen && (
        <section
          className="ax-ai-chat-window"
          aria-label="AI Assistant Chat"
        >
          <AXCard
            propsSize="md"
            propsClassName="ax-ai-chat-card"
            propsHeaderClassName="ax-ai-chat-header"
            propsBodyClassName="ax-ai-chat-body"
            propsFooterClassName="ax-ai-chat-footer"
            propsHeader={
              <div className="ax-flex ax-items-center ax-justify-between ax-w-full">
                <div className="ax-flex ax-items-center ax-gap-2">
                  <Icon name="robot" size={18} />
                  <span className="ax-text-sm ax-font-semibold">
                    AstraX AI Chat
                  </span>
                </div>
                <AXButton
                  propsLabel="Close chat"
                  propsLabelClassName="ax-hidden"
                  propsSize="xs"
                  propsStartIcon={<Icon name="x" size={18} />}
                  propsClassName="ax-ai-chat-close-btn"
                  onClick={() => setIsOpen(false)}
                />
              </div>
            }
            propsBody={
              <div className="ax-ai-chat-messages">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`ax-ai-chat-row ${
                      msg.sender === 'user'
                        ? 'ax-ai-chat-row-user'
                        : 'ax-ai-chat-row-ai'
                    }`}
                  >
                    <div
                      className={`ax-ai-chat-bubble ${
                        msg.sender === 'user'
                          ? 'ax-ai-chat-bubble-user'
                          : 'ax-ai-chat-bubble-ai'
                      } ${msg.isError ? 'ax-ai-chat-bubble-error' : ''}`.trim()}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isSending && (
                  <div className="ax-ai-chat-row ax-ai-chat-row-ai">
                    <div className="ax-ai-chat-bubble ax-ai-chat-bubble-ai">
                      Thinking...
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            }
            propsFooter={
              <form
                noValidate
                onSubmit={handleSend}
                className="ax-flex ax-items-start ax-gap-2 ax-w-full"
              >
                <div className="ax-ai-chat-input-wrap">
                  <AXInputText
                    propsId="ax-ai-chat-input"
                    propsPlaceholder="Ask a question..."
                    propsSize="sm"
                    propsValue={inputValue}
                    propsHasError={hasError}
                    propsErrorMessage={errorMessage}
                    propsReadOnly={isSending}
                    propsOnChange={(e) => {
                      setInputValue(e.target.value);
                      if (hasError && e.target.value.trim().length > 0) {
                        setHasError(false);
                        setErrorMessage('');
                      }
                    }}
                  />
                </div>
                <AXButton
                  propsType="submit"
                  propsLabel="Send"
                  propsLabelClassName="ax-hidden"
                  propsSize="sm"
                  propsStartIcon={<Icon name="send" size={16} />}
                  propsClassName="ax-bg-primary ax-text-white ax-rounded-md ax-ai-chat-send-btn"
                  propsLoading={isSending}
                  propsDisabled={isSending}
                />
              </form>
            }
          />
        </section>
      )}

      <AXButton
        propsLabel={isOpen ? 'Close AI Chat' : 'Open AI Chat'}
        propsLabelClassName="ax-hidden"
        propsSize="md"
        propsStartIcon={<Icon name={isOpen ? 'x' : 'chat-dots-fill'} size={20} />}
        propsClassName="ax-bg-primary ax-text-white ax-ai-chat-fab"
        onClick={() => setIsOpen((prev) => !prev)}
      />
    </div>
  );
};

export default Chat;
