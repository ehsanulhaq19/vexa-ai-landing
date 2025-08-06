import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const ChatDemo = () => {
  const chatContainerRef = useRef(null);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const conversationData = [
    {
      type: 'user',
      message: "What's the best investment strategy for 2024 considering the current market volatility?"
    },
    {
      type: 'assistant',
      message: "Based on current market conditions, I'd recommend a diversified approach focusing on technology stocks, renewable energy, and emerging markets. Consider a 60/40 portfolio split with regular rebalancing. Key sectors to watch: AI/ML, clean energy, and healthcare innovation."
    },
    {
      type: 'user',
      message: "Can you compare this with Claude's perspective on the same question?"
    },
    {
      type: 'assistant',
      message: "Claude would likely emphasize a more conservative approach, focusing on value stocks and dividend-paying companies. While I suggest tech-heavy diversification, Claude might recommend defensive sectors like utilities and consumer staples. Both approaches have merit depending on risk tolerance."
    },
    {
      type: 'user',
      message: "What about real estate investments in this climate?"
    },
    {
      type: 'assistant',
      message: "Real estate presents unique opportunities in 2024. Consider REITs for liquidity, residential properties in growing tech hubs, and commercial real estate in emerging markets. However, be mindful of interest rate sensitivity and local market conditions. Diversification across property types is key."
    },
    {
      type: 'user',
      message: "How do I start with a small budget of $5,000?"
    },
    {
      type: 'assistant',
      message: "With $5,000, start with fractional shares through platforms like Robinhood or M1 Finance. Focus on ETFs like VTI or VOO for broad market exposure. Consider micro-investing apps for automatic contributions. Remember: consistency beats timing, and compound interest is your friend."
    }
  ];

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  const animateMessage = async (messageElement, messageData) => {
    return new Promise((resolve) => {
      gsap.fromTo(messageElement, {
        x: messageData.type === 'user' ? 50 : -50,
        opacity: 0,
        scale: 0.9
      }, {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out',
        onComplete: () => {
          setTimeout(scrollToBottom, 100);
          resolve();
        }
      });
    });
  };

  const showLoadingAnimation = async () => {
    setIsLoading(true);
    scrollToBottom();
    
    // Show loading for 2-3 seconds
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1000));
    setIsLoading(false);
  };

  useEffect(() => {
    const runConversation = async () => {
      // Start after initial render
      await new Promise(resolve => setTimeout(resolve, 1000));

      for (let i = 0; i < conversationData.length; i++) {
        const messageData = conversationData[i];
        
        // Add message to DOM
        setCurrentMessageIndex(i + 1);
        
        // Wait for DOM update
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Animate the message
        const messageElement = document.querySelector(`[data-message-index="${i}"]`);
        if (messageElement) {
          await animateMessage(messageElement, messageData);
        }

        // If this is a user message and there's a next message (AI response), show loading
        if (messageData.type === 'user' && i + 1 < conversationData.length) {
          await showLoadingAnimation();
        }

        // Wait 2 seconds before next message (except for the last one)
        if (i < conversationData.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      }
    };

    runConversation();
  }, []);

  return (
    <section id="demo" className="py-32 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-dark-700 dark:to-dark-900">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 gradient-text">
          See It In Action
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="glass-effect rounded-3xl p-8">
            <div 
              ref={chatContainerRef}
              className="space-y-6 h-96 overflow-y-auto scroll-smooth scrollbar-hide"
            >
              {conversationData.slice(0, currentMessageIndex).map((messageData, index) => (
                <div
                  key={index}
                  data-message-index={index}
                  className={`chat-message ${messageData.type === 'user' ? 'text-right' : 'text-left'}`}
                  style={{ opacity: 0 }}
                >
                  <div className={`inline-block px-6 py-4 rounded-3xl max-w-[70%] ${
                    messageData.type === 'user' 
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white' 
                      : 'bg-white/90 dark:bg-white/10 backdrop-blur-xl text-gray-800 dark:text-white border-2 border-gray-300 dark:border-white/20'
                  }`}>
                    {messageData.message}
                  </div>
                </div>
              ))}
              
              {/* Loading indicator */}
              {isLoading && (
                <div className="chat-message text-left">
                  <div className="inline-block bg-white/90 dark:bg-white/10 backdrop-blur-xl px-6 py-4 rounded-3xl max-w-[70%] border-2 border-gray-300 dark:border-white/20">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full animate-typing"></div>
                      <div className="w-2 h-2 bg-primary-500 rounded-full animate-typing" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-primary-500 rounded-full animate-typing" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatDemo; 