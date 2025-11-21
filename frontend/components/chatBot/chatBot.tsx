"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaComments,
  FaTimes,
  FaPaperPlane,
  FaRobot,
  FaUser,
} from "react-icons/fa";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm your Car Rental assistant. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Pricing questions
    if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("rate")) {
      return "Our daily rates start from $25 and vary based on the vehicle type. Sedans start at $25/day, SUVs at $40/day, and luxury vehicles at $50/day. We also offer weekly and monthly discounts!";
    }

    // Booking questions
    if (lowerMessage.includes("book") || lowerMessage.includes("reserve") || lowerMessage.includes("rent")) {
      return "You can book a car in 3 easy steps: 1) Browse our fleet on the Vehicles page, 2) Select your preferred car and click 'View Details', 3) Fill out the booking form with your dates and location. You can also call us at +996 247-1680!";
    }

    // Location questions
    if (lowerMessage.includes("location") || lowerMessage.includes("where") || lowerMessage.includes("address")) {
      return "We're located at 123 Main Street, New York, NY 10001. We have 25+ locations across the city for your convenience. You can also request free delivery within 10 miles!";
    }

    // Hours questions
    if (lowerMessage.includes("hour") || lowerMessage.includes("open") || lowerMessage.includes("time")) {
      return "We're open Monday to Saturday from 9:00 AM to 9:00 PM. We're closed on Sundays. However, our online booking is available 24/7!";
    }

    // Insurance questions
    if (lowerMessage.includes("insurance") || lowerMessage.includes("coverage") || lowerMessage.includes("protect")) {
      return "All our rentals include full insurance coverage with zero deductible. You're fully protected with comprehensive coverage, collision damage waiver, and 24/7 roadside assistance!";
    }

    // Requirements questions
    if (lowerMessage.includes("require") || lowerMessage.includes("need") || lowerMessage.includes("document")) {
      return "To rent a car, you'll need: 1) A valid driver's license, 2) A credit card in your name, 3) Proof of insurance. International customers may need additional documentation. Minimum age is 21 years.";
    }

    // Cancellation questions
    if (lowerMessage.includes("cancel") || lowerMessage.includes("refund") || lowerMessage.includes("change")) {
      return "We offer free cancellation up to 24 hours before your pickup time with a full refund. You can also modify your reservation anytime through your account or by calling us!";
    }

    // Vehicle types
    if (lowerMessage.includes("car") || lowerMessage.includes("vehicle") || lowerMessage.includes("fleet")) {
      return "We have a diverse fleet of 500+ vehicles including Sedans, SUVs, Luxury cars, Minivans, Pickups, and Cabriolets. All vehicles are regularly maintained and less than 3 years old!";
    }

    // Features/amenities
    if (lowerMessage.includes("feature") || lowerMessage.includes("include") || lowerMessage.includes("amenity")) {
      return "All our vehicles include: GPS navigation, Bluetooth connectivity, Air conditioning, Unlimited mileage, and 24/7 roadside assistance. Premium vehicles also include leather seats and advanced safety features!";
    }

    // Contact questions
    if (lowerMessage.includes("contact") || lowerMessage.includes("call") || lowerMessage.includes("email")) {
      return "You can reach us at: Phone: +996 247-1680 (Mon-Fri 9am-9pm), Email: info@carrental.com, or visit our Contact page for more options!";
    }

    // Delivery questions
    if (lowerMessage.includes("deliver") || lowerMessage.includes("pickup")) {
      return "Yes! We offer free delivery within 10 miles of our location. For longer distances, delivery is available at a nominal fee. You can also pick up your car from any of our 25+ locations!";
    }

    // Payment questions
    if (lowerMessage.includes("pay") || lowerMessage.includes("payment") || lowerMessage.includes("card")) {
      return "We accept all major credit cards (Visa, Mastercard, Amex), debit cards, and cash deposits. Payment is required at the time of booking with a refundable security deposit!";
    }

    // Default response
    return "I'd be happy to help! You can ask me about pricing, booking process, our locations, operating hours, insurance, vehicle types, or any other questions. You can also call us at +996 247-1680 or visit our Contact page!";
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot typing and response
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputValue),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    "What are your rates?",
    "How do I book a car?",
    "Where are you located?",
    "What's your cancellation policy?",
  ];

  return (
    <>
      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-[#5C3BFE] to-[#FF9E0C] rounded-full shadow-2xl flex items-center justify-center text-white z-50 hover:shadow-purple-500/50 transition-shadow"
          >
            <FaComments className="text-2xl" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold">
              1
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed bottom-6 right-6 w-[380px] h-[600px] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-200"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#5C3BFE] to-[#4a2fd3] p-6 text-white">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <FaRobot className="text-2xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Car Rental Assistant</h3>
                    <p className="text-xs text-white/80">Online • Ready to help</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${
                    message.sender === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === "user"
                        ? "bg-[#5C3BFE]"
                        : "bg-gray-300"
                    }`}
                  >
                    {message.sender === "user" ? (
                      <FaUser className="text-white text-sm" />
                    ) : (
                      <FaRobot className="text-gray-700 text-sm" />
                    )}
                  </div>
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                      message.sender === "user"
                        ? "bg-[#5C3BFE] text-white"
                        : "bg-white text-gray-800 border border-gray-200"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === "user"
                          ? "text-white/70"
                          : "text-gray-500"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                    <FaRobot className="text-gray-700 text-sm" />
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {messages.length === 1 && (
              <div className="px-4 py-2 bg-white border-t border-gray-200">
                <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setInputValue(question);
                        setTimeout(handleSend, 100);
                      }}
                      className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-[#5C3BFE] focus:ring-2 focus:ring-[#5C3BFE]/20 outline-none transition-all text-sm"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="w-12 h-12 bg-gradient-to-r from-[#5C3BFE] to-[#FF9E0C] rounded-xl flex items-center justify-center text-white hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaPaperPlane className="text-sm" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
