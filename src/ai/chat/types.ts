export type ChatSender = 'user' | 'ai';

export interface ChatMessage {
  id: string;
  sender: ChatSender;
  text: string;
  isError?: boolean;
}
