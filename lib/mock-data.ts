export interface Chat {
  id: string
  customerName: string
  customerPhone: string
  lastMessage: string
  timestamp: Date
  unreadCount: number
  assignedAgent?: string
  tags: string[]
  orderId?: string
  status: "active" | "pending" | "resolved"
}

export interface MessageReaction {
  emoji: string
  count: number
  users: string[]
}

export interface Message {
  id: string
  chatId: string
  content: string
  timestamp: Date
  isFromCustomer: boolean
  senderName: string
  reactions?: MessageReaction[]
}

export interface Agent {
  id: string
  name: string
  avatar: string
  status: "online" | "offline" | "busy"
}

export interface Reminder {
  id: string
  chatId: string
  message: string
  scheduledFor: Date
  isCompleted: boolean
}

export const mockChats: Chat[] = [
  {
    id: "1",
    customerName: "Sarah Johnson",
    customerPhone: "+1 (555) 123-4567",
    lastMessage: "Hi, I need help with my recent order",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    unreadCount: 2,
    assignedAgent: "John Doe",
    tags: ["urgent", "order-issue"],
    orderId: "ORD-2024-001",
    status: "active",
  },
  {
    id: "2",
    customerName: "Mike Chen",
    customerPhone: "+1 (555) 987-6543",
    lastMessage: "Thank you for the quick response!",
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    unreadCount: 0,
    assignedAgent: "Jane Smith",
    tags: ["resolved"],
    orderId: "ORD-2024-002",
    status: "resolved",
  },
  {
    id: "3",
    customerName: "Emily Davis",
    customerPhone: "+1 (555) 456-7890",
    lastMessage: "When will my package arrive?",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    unreadCount: 1,
    tags: ["shipping"],
    orderId: "ORD-2024-003",
    status: "pending",
  },
  {
    id: "4",
    customerName: "Alex Rodriguez",
    customerPhone: "+1 (555) 321-0987",
    lastMessage: "I love the new features!",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    unreadCount: 0,
    assignedAgent: "John Doe",
    tags: ["feedback", "positive"],
    status: "resolved",
  },
]

export const mockMessages: Message[] = [
  {
    id: "1",
    chatId: "1",
    content: "Hi, I need help with my recent order",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    isFromCustomer: true,
    senderName: "Sarah Johnson",
    reactions: [{ emoji: "👍", count: 1, users: ["Agent"] }],
  },
  {
    id: "2",
    chatId: "1",
    content: "Hello Sarah! I'd be happy to help you with your order. Can you please provide your order number?",
    timestamp: new Date(Date.now() - 4 * 60 * 1000),
    isFromCustomer: false,
    senderName: "John Doe",
    reactions: [{ emoji: "❤️", count: 1, users: ["Sarah Johnson"] }],
  },
  {
    id: "3",
    chatId: "1",
    content: "It's ORD-2024-001",
    timestamp: new Date(Date.now() - 3 * 60 * 1000),
    isFromCustomer: true,
    senderName: "Sarah Johnson",
  },
]

export const mockAgents: Agent[] = [
  { id: "1", name: "John Doe", avatar: "/placeholder.svg?height=32&width=32", status: "online" },
  { id: "2", name: "Jane Smith", avatar: "/placeholder.svg?height=32&width=32", status: "online" },
  { id: "3", name: "Mike Wilson", avatar: "/placeholder.svg?height=32&width=32", status: "busy" },
  { id: "4", name: "Sarah Brown", avatar: "/placeholder.svg?height=32&width=32", status: "offline" },
]

export const quickReplies = [
  "Thank you for contacting us!",
  "I'll look into this right away.",
  "Can you provide more details?",
  "Your order has been processed.",
  "We appreciate your feedback!",
  "Is there anything else I can help you with?",
]

export const mockReminders: Reminder[] = [
  {
    id: "1",
    chatId: "1",
    message: "Follow up on order status",
    scheduledFor: new Date(Date.now() + 24 * 60 * 60 * 1000),
    isCompleted: false,
  },
]
