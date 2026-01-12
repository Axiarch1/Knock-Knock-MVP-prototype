import React from 'react';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Send, Paperclip, Smile, Search } from 'lucide-react';

export default function HostMessages() {
  const [selectedThread, setSelectedThread] = useState<string | null>('1');
  const [messageInput, setMessageInput] = useState('');

  const conversations = [
    {
      id: '1',
      guestName: 'Sarah Williams',
      guestPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      lastMessage: 'Thanks! Looking forward to it. Do you need access to my oven?',
      timestamp: '10 min ago',
      unreadCount: 2,
      bookingRef: 'BK001',
      isOnline: true
    },
    {
      id: '2',
      guestName: 'John Davis',
      guestPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      lastMessage: 'Can we discuss the custom menu?',
      timestamp: '2 hours ago',
      unreadCount: 1,
      bookingRef: 'BK002',
      isOnline: false
    },
    {
      id: '3',
      guestName: 'Emma Thompson',
      guestPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      lastMessage: 'Perfect! See you then.',
      timestamp: 'Yesterday',
      unreadCount: 0,
      bookingRef: 'BK003',
      isOnline: false
    }
  ];

  const messages = [
    {
      id: '1',
      sender: 'guest',
      text: 'Hi Marco! I\'m so excited for the dinner on the 15th!',
      timestamp: '2:30 PM',
      status: 'read'
    },
    {
      id: '2',
      sender: 'host',
      text: 'Thanks for booking! I\'m looking forward to cooking for you. I\'ll arrive about an hour early to prep.',
      timestamp: '2:35 PM',
      status: 'read'
    },
    {
      id: '3',
      sender: 'guest',
      text: 'That sounds great! Is there anything specific you need from my kitchen?',
      timestamp: '2:45 PM',
      status: 'read'
    },
    {
      id: '4',
      sender: 'host',
      text: 'Just a working stove and oven, along with basic utensils. I\'ll bring everything else!',
      timestamp: '3:00 PM',
      status: 'read'
    },
    {
      id: '5',
      sender: 'guest',
      text: 'Thanks! Looking forward to it. Do you need access to my oven?',
      timestamp: '3:15 PM',
      status: 'delivered'
    }
  ];

  const selectedConvo = conversations.find(c => c.id === selectedThread);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageInput.trim()) {
      // In real app, would send message to backend
      setMessageInput('');
    }
  };

  const quickReplies = [
    'Thanks for booking! Looking forward to cooking for you.',
    'I\'ll arrive 1 hour early to set up.',
    'Do you have any dietary restrictions I should know about?',
    'What time works best for you?'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl mb-2">Messages</h1>
          <p className="text-gray-600">Chat with your guests</p>
        </div>

        {/* Messages Container */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-x h-[700px]">
            {/* Conversation List */}
            <div className="lg:col-span-1">
              {/* Search */}
              <div className="p-4 border-b">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input placeholder="Search conversations..." className="pl-10" />
                </div>
              </div>

              {/* Conversations */}
              <div className="overflow-y-auto h-[calc(700px-73px)]">
                {conversations.map((convo) => (
                  <div
                    key={convo.id}
                    onClick={() => setSelectedThread(convo.id)}
                    className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${
                      selectedThread === convo.id ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <img
                          src={convo.guestPhoto}
                          alt={convo.guestName}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        {convo.isOnline && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium truncate">{convo.guestName}</h3>
                          {convo.unreadCount > 0 && (
                            <Badge className="bg-[#FF385C] text-white">
                              {convo.unreadCount}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mb-1">Booking #{convo.bookingRef}</p>
                        <p className="text-sm text-gray-600 truncate">{convo.lastMessage}</p>
                        <p className="text-xs text-gray-500 mt-1">{convo.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Thread */}
            <div className="lg:col-span-2 flex flex-col">
              {selectedConvo ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={selectedConvo.guestPhoto}
                          alt={selectedConvo.guestName}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        {selectedConvo.isOnline && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium">{selectedConvo.guestName}</h3>
                        <p className="text-sm text-gray-600">
                          {selectedConvo.isOnline ? 'Online' : 'Offline'}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Booking
                    </Button>
                  </div>

                  {/* Booking Context Card */}
                  <div className="p-4 bg-blue-50 border-b">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Romantic Tuscan Dinner</p>
                        <p className="text-xs text-gray-600">March 15, 2025 • 19:00 • 4 guests</p>
                      </div>
                      <Button variant="link" size="sm" className="text-[#FF385C]">
                        View Details
                      </Button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === 'host' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[70%] rounded-lg px-4 py-2 ${
                            message.sender === 'host'
                              ? 'bg-[#FF385C] text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{message.text}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <p className={`text-xs ${message.sender === 'host' ? 'text-white/80' : 'text-gray-500'}`}>
                              {message.timestamp}
                            </p>
                            {message.sender === 'host' && (
                              <span className="text-xs text-white/80">
                                {message.status === 'read' ? '✓✓' : '✓'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Replies */}
                  <div className="px-4 py-2 border-t bg-gray-50">
                    <p className="text-xs text-gray-600 mb-2">Quick Replies:</p>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {quickReplies.map((reply, index) => (
                        <button
                          key={index}
                          onClick={() => setMessageInput(reply)}
                          className="px-3 py-1 text-xs bg-white border rounded-full hover:border-[#FF385C] hover:text-[#FF385C] transition whitespace-nowrap"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message Input */}
                  <form onSubmit={handleSendMessage} className="p-4 border-t">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="p-2 hover:bg-gray-100 rounded-full transition"
                      >
                        <Paperclip className="w-5 h-5 text-gray-500" />
                      </button>
                      <Input
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1"
                      />
                      <button
                        type="button"
                        className="p-2 hover:bg-gray-100 rounded-full transition"
                      >
                        <Smile className="w-5 h-5 text-gray-500" />
                      </button>
                      <Button
                        type="submit"
                        className="bg-[#FF385C] hover:bg-[#E31C5F]"
                        disabled={!messageInput.trim()}
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  Select a conversation to start messaging
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}