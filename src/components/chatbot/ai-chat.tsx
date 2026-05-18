"use client";

import { useChat } from "ai/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle, Send, User, X, Sparkles } from "lucide-react";
import { useState } from "react";

export default function AIChat() {
  // استخدام مكتبة Vercel AI القياسية مع توجيهها للـ API الصحيح
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  });

  // إدارة حالة فتح وإغلاق النافذة المنبثقة محلياً لتفادي تعارض الـ custom hooks
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Action Button (FAB) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="fab"
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-blue-600 text-white shadow-2xl shadow-blue-500/20"
            aria-label="Open Elite Assistant"
          >
            <MessageCircle className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Popup Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 w-[22rem] sm:w-96"
          >
            <div className="overflow-hidden rounded-2xl border border-white/[0.05] bg-slate-950/80 shadow-2xl backdrop-blur-xl">
              
              {/* HEADER */}
              <div className="flex items-center justify-between border-b border-white/[0.05] bg-white/[0.02] p-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <Sparkles className="h-4 w-4 text-blue-400" />
                  </div>
                  <div>
                    <span className="font-semibold text-sm text-slate-200 block">Elite Assistant</span>
                    <span className="text-[10px] text-slate-500 block -mt-0.5">Llama 3.3 via Groq</span>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 hover:bg-white/10 text-slate-400 hover:text-white"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* MESSAGES AREA */}
              <ScrollArea className="h-80 p-4">
                <div className="space-y-4">
                  {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full pt-10 text-center p-4">
                      <Bot className="w-7 h-7 text-slate-600 mb-2 animate-pulse" />
                      <p className="text-xs text-slate-400 max-w-[220px] leading-relaxed">
                        Ask about portfolio value, lead scores, or market analytics.
                      </p>
                    </div>
                  )}
                  
                  {/* تحديد النوع الصريح (m: any) لقتل خطأ التايب سكريبت الحاسم */}
                  {messages.map((m: any) => (
                    <div
                      key={m.id}
                      className={cn(
                        "flex gap-2 text-sm",
                        m.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      {m.role === "assistant" && (
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.05] bg-white/[0.02]">
                          <Bot className="h-3.5 w-3.5 text-purple-400" />
                        </div>
                      )}
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                          "max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap",
                          m.role === "user"
                            ? "bg-blue-600 text-white rounded-br-sm"
                            : "border border-white/[0.05] bg-white/[0.03] text-slate-200 rounded-bl-sm"
                        )}
                      >
                        {m.content}
                      </motion.div>
                      {m.role === "user" && (
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.05] bg-white/[0.02]">
                          <User className="h-3.5 w-3.5 text-blue-400" />
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex gap-2 items-center text-xs text-slate-500 animate-pulse pl-9">
                      <Bot className="w-3.5 h-3.5 animate-spin text-purple-400" />
                      <span>Analyzing estate data…</span>
                    </div>
                  )}
                </div>
              </ScrollArea>

              {/* INPUT FORM */}
              <form onSubmit={handleSubmit} className="flex gap-2 border-t border-white/[0.05] p-4 bg-black/20">
                <Input
                  value={input}
                  onChange={handleInputChange}
                  placeholder="Ask anything..."
                  className="border-white/[0.05] bg-black/40 text-white placeholder:text-slate-600 focus-visible:ring-blue-500/50"
                />
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button type="submit" size="icon" disabled={isLoading} className="bg-blue-600 hover:bg-blue-500 text-white">
                    <Send className="h-4 w-4" />
                  </Button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}