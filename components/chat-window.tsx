"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { mockMessages, mockChats, quickReplies, type Message } from "@/lib/mock-data"
import { Send, Smile, Clock, Sparkles, FileText, Lightbulb, CheckCircle } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { cn } from "@/lib/utils"
import { useWallpaper } from "@/lib/wallpaper-context"
import { Confetti } from "@/lib/confetti"

interface ChatWindowProps {
  selectedChatId: string | null
}

export function ChatWindow({ selectedChatId }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [showQuickReplies, setShowQuickReplies] = useState(false)
  const [showAISuggestions, setShowAISuggestions] = useState(false)
  const [showSummary, setShowSummary] = useState(false)
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false)
  const [isGeneratingSuggestions, setIsGeneratingSuggestions] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { currentWallpaper, getWallpaperClass } = useWallpaper()

  const selectedChat = mockChats.find((chat) => chat.id === selectedChatId)
  const chatMessages = messages.filter((msg) => msg.chatId === selectedChatId)

  const emojiOptions = ["👍", "😂", "❤️", "😮", "😢", "🔥"]

  const aiSuggestions = [
    "I understand your concern about the order delay. Let me check the status for you right away.",
    "Thank you for bringing this to our attention. I'll escalate this to our shipping team immediately.",
    "I apologize for any inconvenience. Would you like me to provide a tracking update or offer a solution?",
  ]

  const chatSummary = {
    points: [
      "Customer inquired about order ORD-2024-001 delivery status",
      "Order was delayed due to shipping issues, customer expressed concern",
      "Agent provided tracking information and offered compensation",
      "Customer satisfied with resolution, case marked for follow-up",
    ],
    sentiment: "Neutral to Positive",
    priority: "Medium",
    nextAction: "Follow up in 24 hours to ensure delivery",
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [chatMessages])

  useEffect(() => {
    if (newMessage.length > 0) {
      setIsTyping(true)
      const timer = setTimeout(() => setIsTyping(false), 1000)
      return () => clearTimeout(timer)
    }
  }, [newMessage])

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChatId) return

    const message: Message = {
      id: Date.now().toString(),
      chatId: selectedChatId,
      content: newMessage,
      timestamp: new Date(),
      isFromCustomer: false,
      senderName: "Agent",
    }

    setMessages((prev) => [...prev, message])
    setNewMessage("")
    setShowQuickReplies(false)
    setShowAISuggestions(false)
  }

  const handleEmojiReaction = (messageId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === messageId) {
          const reactions = msg.reactions || []
          const existingReaction = reactions.find((r) => r.emoji === emoji)

          if (existingReaction) {
            // Toggle reaction
            if (existingReaction.users.includes("Current User")) {
              return {
                ...msg,
                reactions: reactions
                  .map((r) =>
                    r.emoji === emoji
                      ? {
                          ...r,
                          count: r.count - 1,
                          users: r.users.filter((u) => u !== "Current User"),
                        }
                      : r,
                  )
                  .filter((r) => r.count > 0),
              }
            } else {
              return {
                ...msg,
                reactions: reactions.map((r) =>
                  r.emoji === emoji
                    ? {
                        ...r,
                        count: r.count + 1,
                        users: [...r.users, "Current User"],
                      }
                    : r,
                ),
              }
            }
          } else {
            return {
              ...msg,
              reactions: [...reactions, { emoji, count: 1, users: ["Current User"] }],
            }
          }
        }
        return msg
      }),
    )
    setShowEmojiPicker(null)
  }

  const generateSummary = () => {
    setIsGeneratingSummary(true)
    // Simulate AI processing
    setTimeout(() => {
      setIsGeneratingSummary(false)
      setShowSummary(true)
    }, 2000)
  }

  const generateAISuggestions = () => {
    setIsGeneratingSuggestions(true)
    // Simulate AI processing
    setTimeout(() => {
      setIsGeneratingSuggestions(false)
      setShowAISuggestions(true)
    }, 1500)
  }

  const markAsResolved = () => {
    setShowConfetti(true)
    // In a real app, this would update the chat status in the backend
    setTimeout(() => {
      alert("Chat marked as resolved! 🎉")
    }, 1000)
  }

  const handleAISuggestion = (suggestion: string) => {
    setNewMessage(suggestion)
  }

  const handleQuickReply = (reply: string) => {
    setNewMessage(reply)
  }

  if (!selectedChatId) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-white">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Send className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-lg font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Select a conversation
          </h3>
          <p className="text-muted-foreground">Choose a conversation from the list to start messaging</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col relative">
      <Confetti trigger={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Chat Header */}
      {selectedChat && (
        <div className="p-4 border-b border-white/20 bg-white/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10 ring-2 ring-white shadow-lg">
              <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-400 text-white font-bold">
                {selectedChat.customerName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-bold text-slate-800">{selectedChat.customerName}</h3>
              <p className="text-sm text-slate-600">{selectedChat.customerPhone}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={generateSummary}
                disabled={isGeneratingSummary}
                className="text-xs flex items-center gap-1 bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200 text-blue-700 hover:from-blue-100 hover:to-cyan-100 rounded-xl"
              >
                <FileText className="w-3 h-3" />
                {isGeneratingSummary ? "Generating..." : "Summarize"}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={markAsResolved}
                className="text-xs flex items-center gap-1 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 text-green-700 hover:from-green-100 hover:to-emerald-100 rounded-xl"
              >
                <CheckCircle className="w-3 h-3" />
                Resolve
              </Button>

              <Badge
                className={cn(
                  "text-xs rounded-xl",
                  selectedChat.status === "active"
                    ? "bg-gradient-to-r from-emerald-500 to-green-500"
                    : selectedChat.status === "pending"
                      ? "bg-gradient-to-r from-amber-500 to-orange-500"
                      : "bg-gradient-to-r from-slate-400 to-gray-400",
                )}
              >
                {selectedChat.status}
              </Badge>
              {selectedChat.orderId && (
                <Badge className="text-xs bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-200 rounded-xl">
                  {selectedChat.orderId}
                </Badge>
              )}
            </div>
          </div>
        </div>
      )}

      {showSummary && (
        <Card className="m-4 border-accent/20 bg-accent/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-accent" />
              <h4 className="font-medium text-sm">AI Conversation Summary</h4>
              <Button variant="ghost" size="sm" onClick={() => setShowSummary(false)} className="ml-auto h-6 w-6 p-0">
                ×
              </Button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <h5 className="font-medium mb-1">Key Points:</h5>
                <ul className="space-y-1 text-muted-foreground">
                  {chatSummary.points.map((point, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-accent rounded-full mt-2 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-4 text-xs">
                <div>
                  <span className="font-medium">Sentiment:</span> {chatSummary.sentiment}
                </div>
                <div>
                  <span className="font-medium">Priority:</span> {chatSummary.priority}
                </div>
              </div>
              <div className="text-xs">
                <span className="font-medium">Next Action:</span> {chatSummary.nextAction}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Messages */}
      <div className={cn("flex-1 overflow-y-auto p-4 space-y-4", getWallpaperClass(currentWallpaper))}>
        {chatMessages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex gap-3 animate-scale-hover group",
              message.isFromCustomer ? "justify-start" : "justify-end",
            )}
          >
            {message.isFromCustomer && (
              <Avatar className="w-8 h-8 ring-2 ring-white/50 shadow-lg">
                <AvatarFallback className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold">
                  {message.senderName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
            )}

            <div className="flex flex-col max-w-[70%]">
              <div
                className={cn(
                  "rounded-2xl px-4 py-3 shadow-lg backdrop-blur-sm transition-all duration-300 relative",
                  message.isFromCustomer
                    ? "bg-white/90 text-slate-800 border border-white/50"
                    : "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-purple-200/50",
                )}
              >
                <p className="text-sm font-medium">{message.content}</p>
                <p
                  className={cn(
                    "text-xs mt-1 font-medium",
                    message.isFromCustomer ? "text-slate-500" : "text-white/80",
                  )}
                >
                  {formatDistanceToNow(message.timestamp, { addSuffix: true })}
                </p>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowEmojiPicker(showEmojiPicker === message.id ? null : message.id)}
                  className="absolute -bottom-2 -right-2 w-6 h-6 p-0 rounded-full bg-white/90 backdrop-blur-sm shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Smile className="w-3 h-3 text-slate-600" />
                </Button>
              </div>

              {message.reactions && message.reactions.length > 0 && (
                <div className="flex gap-1 mt-1 flex-wrap">
                  {message.reactions.map((reaction, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleEmojiReaction(message.id, reaction.emoji)}
                      className="h-6 px-2 text-xs bg-white/80 backdrop-blur-sm border-white/50 hover:bg-white/90 rounded-full"
                    >
                      {reaction.emoji} {reaction.count}
                    </Button>
                  ))}
                </div>
              )}

              {showEmojiPicker === message.id && (
                <div className="flex gap-1 mt-2 p-2 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-white/50">
                  {emojiOptions.map((emoji) => (
                    <Button
                      key={emoji}
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEmojiReaction(message.id, emoji)}
                      className="w-8 h-8 p-0 hover:bg-purple-100 rounded-lg"
                    >
                      {emoji}
                    </Button>
                  ))}
                </div>
              )}
            </div>

            {!message.isFromCustomer && (
              <Avatar className="w-8 h-8 ring-2 ring-white/50 shadow-lg">
                <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-400 text-white text-xs font-bold">
                  A
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3 justify-start">
            <Avatar className="w-8 h-8 ring-2 ring-white/50 shadow-lg">
              <AvatarFallback className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold">A</AvatarFallback>
            </Avatar>
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg border border-white/50">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {showAISuggestions && (
        <div className="p-4 border-t border-white/20 bg-accent/5">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-4 h-4 text-accent" />
            <h4 className="font-medium text-sm">AI Reply Suggestions</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAISuggestions(false)}
              className="ml-auto h-6 w-6 p-0"
            >
              ×
            </Button>
          </div>
          <div className="space-y-2">
            {aiSuggestions.map((suggestion, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleAISuggestion(suggestion)}
                className="text-xs text-left h-auto p-2 whitespace-normal justify-start"
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Quick Replies */}
      {showQuickReplies && (
        <div className="p-4 border-t border-white/20 bg-muted/20">
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((reply, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleQuickReply(reply)}
                className="text-xs"
              >
                {reply}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Message Input */}
      <div className="p-4 border-t border-white/20 bg-white/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowQuickReplies(!showQuickReplies)}
            className={cn("shrink-0 rounded-xl", showQuickReplies && "bg-purple-100 text-purple-600")}
          >
            <Clock className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={generateAISuggestions}
            disabled={isGeneratingSuggestions}
            className={cn("shrink-0 rounded-xl", showAISuggestions && "bg-purple-100 text-purple-600")}
            title="Get AI reply suggestions"
          >
            {isGeneratingSuggestions ? (
              <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
          </Button>
          <Button variant="ghost" size="icon" className="shrink-0 rounded-xl">
            <Smile className="w-4 h-4" />
          </Button>
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1 rounded-2xl bg-white/50 backdrop-blur-sm border-white/30 focus:bg-white/70 focus:border-purple-300"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="shrink-0 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
