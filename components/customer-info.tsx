"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockChats, type Chat } from "@/lib/mock-data"
import { Phone, Mail, Package, Tag, X, Plus, User, Clock, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface CustomerInfoProps {
  chatId: string
}

export function CustomerInfo({ chatId }: CustomerInfoProps) {
  const [newTag, setNewTag] = useState("")
  const [isAddingTag, setIsAddingTag] = useState(false)
  const [customerTags, setCustomerTags] = useState<string[]>([])

  const chat = mockChats.find((c) => c.id === chatId)

  if (!chat) {
    return (
      <div className="h-full flex items-center justify-center p-4">
        <p className="text-muted-foreground">Customer information not found</p>
      </div>
    )
  }

  // Initialize tags from chat data
  const allTags = [...chat.tags, ...customerTags]

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const handleAddTag = () => {
    if (newTag.trim() && !allTags.includes(newTag.trim())) {
      setCustomerTags((prev) => [...prev, newTag.trim()])
      setNewTag("")
      setIsAddingTag(false)
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setCustomerTags((prev) => prev.filter((tag) => tag !== tagToRemove))
  }

  const getStatusColor = (status: Chat["status"]) => {
    switch (status) {
      case "active":
        return "bg-gradient-to-r from-emerald-500 to-green-500 text-white"
      case "pending":
        return "bg-gradient-to-r from-amber-500 to-orange-500 text-white"
      case "resolved":
        return "bg-gradient-to-r from-slate-400 to-gray-400 text-white"
      default:
        return "bg-gradient-to-r from-slate-400 to-gray-400 text-white"
    }
  }

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-b from-slate-50 to-white">
      {/* Customer Header */}
      <div className="p-6 border-b border-white/20 bg-white/80 backdrop-blur-sm">
        <div className="flex flex-col items-center text-center">
          <div className="relative animate-float">
            <Avatar className="w-20 h-20 mb-4 ring-4 ring-white shadow-xl">
              <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-400 text-white text-xl font-bold">
                {getInitials(chat.customerName)}
              </AvatarFallback>
            </Avatar>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg animate-pulse-slow">
              <Star className="w-3 h-3 text-white" />
            </div>
          </div>
          <h2 className="text-xl font-bold mb-2 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            {chat.customerName}
          </h2>
          <Badge className={cn("text-xs rounded-xl shadow-lg animate-notification-pop", getStatusColor(chat.status))}>
            {chat.status.charAt(0).toUpperCase() + chat.status.slice(1)}
          </Badge>
        </div>
      </div>

      {/* Contact Information */}
      <Card className="m-4 border-0 shadow-xl bg-white/80 backdrop-blur-sm animate-slide-up">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold flex items-center gap-2 text-slate-800">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 animate-scale-hover">
            <Phone className="w-4 h-4 text-blue-600" />
            <div>
              <p className="text-sm font-bold text-blue-800">{chat.customerPhone}</p>
              <p className="text-xs text-blue-600">Phone</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 animate-scale-hover">
            <Mail className="w-4 h-4 text-purple-600" />
            <div>
              <p className="text-sm font-bold text-purple-800">
                {chat.customerName.toLowerCase().replace(" ", ".")}@email.com
              </p>
              <p className="text-xs text-purple-600">Email</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Order Information */}
      {chat.orderId && (
        <Card
          className="m-4 border-0 shadow-xl bg-white/80 backdrop-blur-sm animate-slide-up"
          style={{ animationDelay: "0.1s" }}
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-slate-800">
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-400 rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-white" />
              </div>
              Order Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
              <p className="text-sm font-bold text-green-800">{chat.orderId}</p>
              <p className="text-xs text-green-600">Order ID</p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200">
              <p className="text-sm font-bold text-amber-800">$149.99</p>
              <p className="text-xs text-amber-600">Order Value</p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200">
              <p className="text-sm font-bold text-indigo-800">Processing</p>
              <p className="text-xs text-indigo-600">Status</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tags */}
      <Card
        className="m-4 border-0 shadow-xl bg-white/80 backdrop-blur-sm animate-slide-up"
        style={{ animationDelay: "0.2s" }}
      >
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold flex items-center gap-2 text-slate-800">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-rose-400 rounded-lg flex items-center justify-center">
              <Tag className="w-4 h-4 text-white" />
            </div>
            Tags
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-3">
            {allTags.map((tag) => (
              <Badge
                key={tag}
                className="text-xs flex items-center gap-1 bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 border-pink-200 rounded-xl animate-wiggle hover:from-pink-200 hover:to-rose-200 transition-all duration-300"
              >
                {tag}
                {customerTags.includes(tag) && (
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-1 hover:bg-red-200 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </Badge>
            ))}
          </div>

          {isAddingTag ? (
            <div className="flex gap-2 animate-slide-down">
              <Input
                placeholder="Enter tag name"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
                className="text-xs h-8 rounded-xl bg-white/70 backdrop-blur-sm border-pink-200 focus:border-pink-400"
                autoFocus
              />
              <Button
                size="sm"
                onClick={handleAddTag}
                className="h-8 px-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
              >
                Add
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setIsAddingTag(false)
                  setNewTag("")
                }}
                className="h-8 px-3 rounded-xl border-pink-200 text-pink-700 hover:bg-pink-50"
              >
                Cancel
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAddingTag(true)}
              className="text-xs h-8 flex items-center gap-1 rounded-xl border-pink-200 text-pink-700 hover:bg-gradient-to-r hover:from-pink-50 hover:to-rose-50 animate-scale-hover"
            >
              <Plus className="w-3 h-3" />
              Add Tag
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Assignment Information */}
      {chat.assignedAgent && (
        <Card
          className="m-4 border-0 shadow-xl bg-white/80 backdrop-blur-sm animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-slate-800">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-lg flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              Assignment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200">
              <Avatar className="w-8 h-8 ring-2 ring-white shadow-lg">
                <AvatarFallback className="bg-gradient-to-br from-indigo-400 to-purple-400 text-white text-xs font-bold">
                  {getInitials(chat.assignedAgent)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-bold text-indigo-800">{chat.assignedAgent}</p>
                <p className="text-xs text-indigo-600">Assigned Agent</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Activity */}
      <Card
        className="m-4 border-0 shadow-xl bg-white/80 backdrop-blur-sm animate-slide-up"
        style={{ animationDelay: "0.4s" }}
      >
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold flex items-center gap-2 text-slate-800">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-400 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-white" />
            </div>
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-xs space-y-3">
            <div className="flex justify-between p-2 rounded-lg bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200">
              <span className="text-orange-700 font-medium">Last message</span>
              <span className="text-orange-600 font-bold">5 minutes ago</span>
            </div>
            <div className="flex justify-between p-2 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200">
              <span className="text-blue-700 font-medium">First contact</span>
              <span className="text-blue-600 font-bold">2 days ago</span>
            </div>
            <div className="flex justify-between p-2 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
              <span className="text-green-700 font-medium">Response time</span>
              <span className="text-green-600 font-bold animate-pulse-slow">2 minutes</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
