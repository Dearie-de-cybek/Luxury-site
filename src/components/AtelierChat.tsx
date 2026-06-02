"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "iconoir-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  sender: "advisor" | "user";
  text: string;
}

const PRESETS = {
  "I am looking for a signature bag.":
    "Our leather goods are hand-sculpted in Tuscany using vegetable-tanned hides. The Signature Tote is currently highlighted on our main showcase.",
  "Tell me about personalization.":
    "We offer custom hot-embossing of initials and tailored sizing adjustments on ready-to-wear items at our flagship locations.",
  "Book a showroom appointment.":
    "Private styling consultations can be scheduled through our Inquiries form in the Contact page. Our staff will orchestrate your visit."
};

export default function AtelierChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      sender: "advisor",
      text: "Welcome to Paddy Atelier. We craft bespoke wardrobe and spatial concepts. How may we assist your styling journey today?"
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputText, setInputText] = useState("");
  const [connectingAgent, setConnectingAgent] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSelectPreset = (preset: keyof typeof PRESETS) => {
    // Add user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: preset
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate advisor typing
    setTimeout(() => {
      setIsTyping(false);
      const advisorMsg: Message = {
        id: `advisor-${Date.now()}`,
        sender: "advisor",
        text: PRESETS[preset]
      };
      setMessages(prev => [...prev, advisorMsg]);
    }, 1200);
  };

  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: inputText
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const advisorMsg: Message = {
        id: `advisor-${Date.now()}`,
        sender: "advisor",
        text: "Thank you for your message. For bespoke custom requests, please connect with a live agent below or visit our flagship showroom."
      };
      setMessages(prev => [...prev, advisorMsg]);
    }, 1200);
  };

  const handleConnectLive = () => {
    if (connectingAgent) return;
    setConnectingAgent(true);

    const userActionMsg: Message = {
      id: `action-${Date.now()}`,
      sender: "user",
      text: "Requesting Live Client Advisor..."
    };
    setMessages(prev => [...prev, userActionMsg]);

    setTimeout(() => {
      setConnectingAgent(false);
      const systemReply: Message = {
        id: `system-${Date.now()}`,
        sender: "advisor",
        text: "All Client Advisors are currently assisting other guests. Please select one of our curated atelier prompts or leave your email in our Contact page."
      };
      setMessages(prev => [...prev, systemReply]);
    }, 2000);
  };

  return (
    <>
      {/* Floating Black Boxy Button with Breathing Pulse */}
      <div className="fixed bottom-8 right-8 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="relative rounded-none bg-[#0d0d0d] text-white py-4 px-6 text-[10px] md:text-xs uppercase tracking-[0.3em] font-light cursor-pointer block border border-transparent hover:bg-white hover:text-[#0d0d0d] hover:border-black transition-all duration-500 shadow-xl"
        >
          <span className="relative z-10">Atelier</span>
          {/* Subtle slow breathing outline pulse */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -inset-1 border border-[#0d0d0d] pointer-events-none"
          />
        </button>
      </div>

      {/* Slide-out Atelier Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 cursor-pointer"
            />

            {/* Atelier Chat Sidebar Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 180, damping: 25 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[440px] bg-zinc-50 p-8 md:p-10 z-50 flex flex-col justify-between shadow-2xl rounded-none border-l border-zinc-100 relative overflow-hidden"
            >
              {/* Background Image of a Luxury Shop, blurred yet visible */}
              <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=90"
                  alt="Atelier Background"
                  className="w-full h-full object-cover scale-110 blur-[14px]"
                />
                {/* Warm white wash — keeps image present, text readable */}
                <div className="absolute inset-0 bg-white/60" />
              </div>

              {/* Content Wrapper to ensure elements sit on top of background */}
              <div className="relative z-10 flex flex-col justify-between h-full w-full">
                {/* Header */}
                <div className="flex justify-between items-center pb-6 border-b border-zinc-100">
                  <div className="text-left">
                    <h3 className="text-sm font-light uppercase tracking-[0.3em] text-[#0d0d0d]">
                      Paddy Atelier
                    </h3>
                    <p className="text-[9px] font-mono text-zinc-400 tracking-widest uppercase mt-0.5">
                      Bespoke Digital Consultations
                    </p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="hover:opacity-60 transition-opacity cursor-pointer p-1"
                  >
                    <X className="w-5 h-5 text-[#0d0d0d]" />
                  </button>
                </div>

                {/* Chat History */}
                <div className="flex-grow overflow-y-auto my-6 pr-2 space-y-6 scrollbar-thin">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={cn(
                        "flex flex-col max-w-[85%] text-left",
                        msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                      )}
                    >
                      <span className="text-[8px] font-mono text-zinc-400 tracking-widest uppercase mb-1">
                        {msg.sender === "advisor" ? "Advisor" : "Guest"}
                      </span>
                      <div
                        className={cn(
                          "p-4 text-[10px] md:text-[11px] tracking-widest leading-relaxed uppercase rounded-none",
                          msg.sender === "user"
                            ? "bg-[#0d0d0d] text-white"
                            : "bg-zinc-50 text-luxury-text"
                        )}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex flex-col max-w-[85%] items-start text-left">
                      <span className="text-[8px] font-mono text-zinc-400 tracking-widest uppercase mb-1">
                        Advisor
                      </span>
                      <div className="bg-zinc-50 text-zinc-400 p-4 text-[10px] tracking-widest uppercase rounded-none animate-pulse">
                        Writing response...
                      </div>
                    </div>
                  )}

                  {connectingAgent && (
                    <div className="flex flex-col max-w-[85%] items-start text-left">
                      <span className="text-[8px] font-mono text-zinc-400 tracking-widest uppercase mb-1">
                        System
                      </span>
                      <div className="bg-zinc-50 text-zinc-400 p-4 text-[10px] tracking-widest uppercase rounded-none animate-pulse">
                        Establishing advisor link...
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Action Panel */}
                <div className="space-y-6">
                  {/* Preset Options (shown only if not currently typing/connecting) */}
                  {!isTyping && !connectingAgent && (
                    <div className="space-y-2 text-left">
                      <span className="text-[8px] font-mono text-zinc-400 tracking-widest uppercase block mb-2">
                        Suggested Inquiries
                      </span>
                      {Object.keys(PRESETS).map((preset) => (
                        <button
                          key={preset}
                          onClick={() => handleSelectPreset(preset as keyof typeof PRESETS)}
                          className="w-full text-left p-3 border border-zinc-200 text-[9px] uppercase tracking-widest font-light text-zinc-600 hover:text-black hover:border-black transition-all duration-300 rounded-none block cursor-pointer"
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Custom Input form & Live Agent action */}
                  <div className="pt-4 border-t border-zinc-100 space-y-4">
                    {/* Live Agent Link */}
                    <button
                      onClick={handleConnectLive}
                      disabled={connectingAgent || isTyping}
                      className="group flex items-center justify-between w-full text-left text-[9px] uppercase tracking-widest font-light text-[#0d0d0d] hover:opacity-75 transition-opacity disabled:opacity-50 cursor-pointer"
                    >
                      <span>Connect with a Live Client Advisor</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <form onSubmit={handleCustomSend} className="flex items-center gap-2 pt-2">
                      <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Inquire here..."
                        disabled={isTyping || connectingAgent}
                        className="flex-grow bg-transparent border-b border-zinc-200 py-2.5 text-[10px] tracking-widest uppercase bg-transparent outline-none focus:border-black disabled:opacity-50 text-[#0d0d0d]"
                      />
                      <button
                        type="submit"
                        disabled={isTyping || connectingAgent || !inputText.trim()}
                        className="text-[10px] uppercase tracking-widest font-light text-[#0d0d0d] disabled:opacity-40 hover:opacity-75 transition-opacity cursor-pointer px-2"
                      >
                        Send
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
