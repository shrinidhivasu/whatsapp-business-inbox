"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useWallpaper, type WallpaperType } from "@/lib/wallpaper-context"
import { Palette, Check, Bell, Shield, User, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

export function SettingsPage() {
  const { currentWallpaper, setWallpaper, getWallpaperClass } = useWallpaper()
  const [notifications, setNotifications] = useState(true)
  const [autoReply, setAutoReply] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)

  const wallpaperOptions: Array<{
    id: WallpaperType
    name: string
    description: string
    preview: string
  }> = [
    {
      id: "white",
      name: "Clean White",
      description: "Classic clean background",
      preview: "bg-white border-2 border-slate-200",
    },
    {
      id: "blue",
      name: "Calm Blue",
      description: "Soothing blue gradient",
      preview: "gradient-chat-bg-blue",
    },
    {
      id: "pink",
      name: "Pink Purple",
      description: "Vibrant pink to purple",
      preview: "gradient-chat-bg-pink",
    },
    {
      id: "green",
      name: "Fresh Green",
      description: "Natural green tones",
      preview: "gradient-chat-bg-green",
    },
    {
      id: "dark",
      name: "Dark Mode",
      description: "Professional dark theme",
      preview: "gradient-chat-bg-dark",
    },
    {
      id: "neon",
      name: "Neon Fun",
      description: "Energetic neon colors",
      preview: "gradient-chat-bg-neon",
    },
  ]

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 to-white p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Settings
          </h1>
          <p className="text-muted-foreground">Customize your business inbox experience</p>
        </div>

        {/* Chat Wallpaper Settings */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-purple-600" />
              <CardTitle className="text-xl">Chat Wallpaper</CardTitle>
            </div>
            <CardDescription>Choose a background theme for your chat conversations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {wallpaperOptions.map((option) => (
                <div
                  key={option.id}
                  className={cn(
                    "relative p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:scale-105",
                    currentWallpaper === option.id
                      ? "border-purple-500 shadow-lg shadow-purple-200/50"
                      : "border-slate-200 hover:border-purple-300",
                  )}
                  onClick={() => setWallpaper(option.id)}
                >
                  {/* Preview */}
                  <div className={cn("w-full h-24 rounded-xl mb-3 relative overflow-hidden", option.preview)}>
                    {/* Mock chat bubbles */}
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 text-xs">
                      Hello!
                    </div>
                    <div className="absolute bottom-2 right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg px-2 py-1 text-xs">
                      Hi there!
                    </div>
                  </div>

                  {/* Option Info */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-sm">{option.name}</h3>
                      {currentWallpaper === option.id && <Check className="w-4 h-4 text-purple-600" />}
                    </div>
                    <p className="text-xs text-muted-foreground">{option.description}</p>
                  </div>

                  {currentWallpaper === option.id && (
                    <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                      Active
                    </Badge>
                  )}
                </div>
              ))}
            </div>

            {/* Current Preview */}
            <div className="mt-6 p-4 rounded-2xl border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
              <h4 className="font-semibold text-sm mb-2 text-purple-800">Current Wallpaper Preview</h4>
              <div
                className={cn("w-full h-32 rounded-xl relative overflow-hidden", getWallpaperClass(currentWallpaper))}
              >
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg">
                  <p className="text-sm font-medium text-slate-800">Customer message</p>
                </div>
                <div className="absolute bottom-3 right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl px-4 py-2 shadow-lg">
                  <p className="text-sm font-medium">Your reply</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-xl">Notifications</CardTitle>
            </div>
            <CardDescription>Manage how you receive notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200">
              <div>
                <Label htmlFor="notifications" className="font-semibold text-blue-800">
                  Push Notifications
                </Label>
                <p className="text-sm text-blue-600">Get notified of new messages</p>
              </div>
              <Switch id="notifications" checked={notifications} onCheckedChange={setNotifications} />
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
              <div>
                <Label htmlFor="sound" className="font-semibold text-green-800">
                  Sound Alerts
                </Label>
                <p className="text-sm text-green-600">Play sound for new messages</p>
              </div>
              <Switch id="sound" checked={soundEnabled} onCheckedChange={setSoundEnabled} />
            </div>
          </CardContent>
        </Card>

        {/* Chat Settings */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-green-600" />
              <CardTitle className="text-xl">Chat Features</CardTitle>
            </div>
            <CardDescription>Configure chat behavior and features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200">
              <div>
                <Label htmlFor="auto-reply" className="font-semibold text-amber-800">
                  Auto Reply
                </Label>
                <p className="text-sm text-amber-600">Send automatic responses when away</p>
              </div>
              <Switch id="auto-reply" checked={autoReply} onCheckedChange={setAutoReply} />
            </div>
          </CardContent>
        </Card>

        {/* Account Settings */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-600" />
              <CardTitle className="text-xl">Account</CardTitle>
            </div>
            <CardDescription>Manage your account settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              variant="outline"
              className="w-full justify-start rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200 text-indigo-700 hover:from-indigo-100 hover:to-purple-100"
            >
              <User className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start rounded-xl bg-gradient-to-r from-slate-50 to-gray-50 border-slate-200 text-slate-700 hover:from-slate-100 hover:to-gray-100"
            >
              <Shield className="w-4 h-4 mr-2" />
              Privacy & Security
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
