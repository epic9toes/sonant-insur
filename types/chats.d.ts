interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
  isTyping?: boolean;
}

interface ChatState {
  messages: Message[];
  isLoading: boolean;
}
