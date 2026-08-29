export const messages = [
  {
    id: "1",
    senderId: "2",
    senderName: "Simran Kaur",
    senderAvatar: "https://randomuser.me/api/portraits/women/21.jpg",
    lastMessage: "That sounds great! Let's collaborate on the project.",
    timestamp: "2026-08-28T14:30:00Z",
    isOnline: true,
    unreadCount: 2,
  },
  {
    id: "2",
    senderId: "3",
    senderName: "Amanpreet Singh",
    senderAvatar: "https://randomuser.me/api/portraits/men/31.jpg",
    lastMessage: "When are you free to discuss the project timeline?",
    timestamp: "2026-08-27T10:15:00Z",
    isOnline: false,
    unreadCount: 0,
  },
  {
    id: "3",
    senderId: "4",
    senderName: "Neha Sharma",
    senderAvatar: "https://randomuser.me/api/portraits/women/41.jpg",
    lastMessage: "I reviewed the UI mockups. They look amazing!",
    timestamp: "2026-08-26T18:45:00Z",
    isOnline: true,
    unreadCount: 1,
  },
  {
    id: "4",
    senderId: "5",
    senderName: "Rajesh Kumar",
    senderAvatar: "https://randomuser.me/api/portraits/men/51.jpg",
    lastMessage: "Sure, I can help with the backend API.",
    timestamp: "2026-08-25T09:20:00Z",
    isOnline: false,
    unreadCount: 0,
  },
];

export const chatHistory = {
  "2": [
    { id: "1", senderName: "You", text: "Hi Simran! How are you?", timestamp: "2026-08-28T14:15:00Z", isOwn: true },
    { id: "2", senderName: "Simran Kaur", text: "Hey! I'm doing great. How about you?", timestamp: "2026-08-28T14:20:00Z", isOwn: false },
    { id: "3", senderName: "You", text: "I'm good. Interested in the new project?", timestamp: "2026-08-28T14:25:00Z", isOwn: true },
    { id: "4", senderName: "Simran Kaur", text: "That sounds great! Let's collaborate on the project.", timestamp: "2026-08-28T14:30:00Z", isOwn: false },
  ],
};
