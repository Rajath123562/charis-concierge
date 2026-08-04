"use client";

import { useChat } from "ai/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    maxSteps: 3,
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="min-h-screen bg-[#1A0101] text-[#F3E5D8] flex flex-col font-light relative">
      <header className="p-6 border-b border-[#D4AF37]/20 flex justify-between items-center bg-[#1A0101]/90 backdrop-blur-md sticky top-0 z-10">
        <Link href="/dashboard" className="text-xs uppercase tracking-widest hover:text-[#D4AF37] transition-colors">
          ← Dashboard
        </Link>
        <h1 className="text-lg font-serif text-[#D4AF37] tracking-widest">CHARIS Concierge</h1>
        <div className="w-20"></div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 md:p-12 space-y-8">
        <div className="max-w-3xl mx-auto space-y-8">
          {messages.length === 0 && (
            <div className="text-center text-[#F3E5D8]/50 pt-20">
              <p className="font-serif text-2xl text-[#D4AF37] mb-4">Welcome to the Atelier.</p>
              <p>Send a message to begin your curated gifting experience.</p>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className="flex flex-col space-y-4">
              {m.content && (
                <div className={"max-w-[80%] rounded-2xl p-5 " + (m.role === 'user' ? "bg-[#3A0303] text-white self-end rounded-br-none shadow-lg" : "bg-[#2A0202] border border-[#D4AF37]/20 text-[#F3E5D8]/90 self-start rounded-bl-none shadow-lg")}>
                  <p className="text-[10px] uppercase tracking-widest opacity-50 mb-2">{m.role === 'user' ? 'You' : 'Charis'}</p>
                  <p className="leading-relaxed">{m.content}</p>
                </div>
              )}

              {m.toolInvocations?.map((toolInvocation) => {
                const toolCallId = toolInvocation.toolCallId;
                
                if (toolInvocation.toolName === 'find_luxury_gifts') {
                  if ('result' in toolInvocation) {
                    const products = toolInvocation.result;
                    return (
                      <div key={toolCallId} className="w-full self-start overflow-hidden py-4">
                        <p className="text-xs uppercase tracking-widest text-[#D4AF37] mb-4">Curated Selections:</p>
                        <div className="flex overflow-x-auto gap-4 pb-4 snap-x">
                          {products.map((product: any) => (
                            <div key={product.id} className="min-w-[280px] max-w-[280px] bg-[#2A0202] border border-[#D4AF37]/30 rounded-xl overflow-hidden snap-start shrink-0 flex flex-col shadow-xl">
                              <div className="h-48 w-full bg-[#3A0303] overflow-hidden flex-shrink-0 relative">
                                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="p-5 flex-1 flex flex-col">
                                <h3 className="font-serif text-[#D4AF37] text-lg mb-2 leading-tight">{product.name}</h3>
                                <p className="text-xl font-light mb-4">${product.price.toLocaleString()}</p>
                                <p className="text-xs text-[#F3E5D8]/70 mb-4 line-clamp-2">{product.description}</p>
                                <div className="mt-auto pt-4 border-t border-[#D4AF37]/10">
                                  <button 
                                    className="w-full text-xs uppercase tracking-widest text-[#D4AF37] hover:text-white transition-colors py-2 text-center" 
                                    onClick={() => setSelectedProduct(product)}
                                  >
                                    View Details
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  } else {
                    return (
                      <div key={toolCallId} className="self-start text-xs uppercase tracking-widest text-[#D4AF37] animate-pulse py-4">
                        Consulting the archives...
                      </div>
                    );
                  }
                }
              })}
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <div className="self-start text-xs uppercase tracking-widest text-[#D4AF37] animate-pulse">
              Charis is writing...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="p-6 bg-[#1A0101]/95 backdrop-blur border-t border-[#D4AF37]/20 sticky bottom-0 z-10">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <input
              className="flex-1 bg-[#2A0202] border border-[#D4AF37]/30 rounded-full px-6 py-4 text-[#F3E5D8] focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-[#F3E5D8]/30 font-light"
              value={input}
              placeholder="E.g., I'm looking for a gift for my sister..."
              onChange={handleInputChange}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-[#D4AF37] text-[#2A0202] px-8 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-[#F3E5D8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(212,175,55,0.2)]"
            >
              Send
            </button>
          </form>
        </div>
      </footer>

      {/* LUXURY PRODUCT MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#2A0202] border border-[#D4AF37]/30 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row">
            <div className="w-full md:w-1/2 h-64 md:h-auto bg-[#3A0303]">
              <img src={selectedProduct.imageUrl} alt={selectedProduct.name} className="w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-1/2 p-8 flex flex-col relative">
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-[#F3E5D8]/50 hover:text-white text-xl"
              >
                ✕
              </button>
              <h2 className="text-2xl font-serif text-[#D4AF37] mb-2 pr-6">{selectedProduct.name}</h2>
              <p className="text-xl font-light mb-6">${selectedProduct.price.toLocaleString()}</p>
              
              <div className="space-y-6 flex-1">
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]/70 mb-2">The Story</h3>
                  <p className="text-sm text-[#F3E5D8]/80 leading-relaxed">{selectedProduct.symbolicMeaning}</p>
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]/70 mb-2">Logistics</h3>
                  <p className="text-sm text-[#F3E5D8]/80">{selectedProduct.estimatedDelivery}</p>
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]/70 mb-2">AI Gift Note</h3>
                  <textarea 
                    placeholder="Ask Charis to draft a personalized note..." 
                    className="w-full bg-[#1A0101] border border-[#D4AF37]/20 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-[#D4AF37] h-20 resize-none placeholder:text-[#F3E5D8]/30"
                  ></textarea>
                </div>
              </div>
              <button className="w-full bg-[#D4AF37] text-[#2A0202] py-4 rounded-lg uppercase tracking-widest text-xs font-bold hover:bg-[#F3E5D8] transition-all mt-8">
                Acquire Gift
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}