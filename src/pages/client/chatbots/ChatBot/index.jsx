import { useCallback, useEffect, useRef, useState } from "react"
import { sentMessage } from "../../../../api/client/chatBot.api"
import * as storageMesage from '../../../../helpers/storageChatbot';
import ReactMarkdown from 'react-markdown';

const ROLE_USER = "user"
const ROLE_ASSISTANT = "model"

function ChatBot() {
  const [messages, setMessages] = useState(storageMesage.getMessages())
  const messagesEndRef = useRef(null);
  const [isThinking, setThinking] = useState(false)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const standardizeHistory = useCallback((history, limit = 3) => {
    return history
      .slice(-limit)
      .map(({ role, content, createdAt }) => ({
        role: role,
        content: content,
        createdAt: createdAt
      }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setThinking(true)

    const form = e.target;
    const message = form.message.value || "";
    if (!message.trim()) return;

    const data = {
      id: Date.now() + Math.random(),
      role: ROLE_USER,
      type: "success",
      content: message,
      createdAt: new Date().toISOString()
    };

    storageMesage.addToMessages(data)
    setMessages(prev => [...prev, data]);
    form.reset();

    try {
      const historyMessages = storageMesage.getMessages() ?? []
      const cleanHistory = standardizeHistory(historyMessages);
      const response = await sentMessage({ message: message, historyMessages: cleanHistory });
      if (response.status === 201) {
        setThinking(false)
        const botData = response?.data?.data
        storageMesage.addToMessages(botData)
        setMessages(prev => [...prev, botData]);
      } else {
        throw new Error();
      }
    } catch (error) {
      const dataError = {
        id: Date.now() + Math.random(),
        role: ROLE_ASSISTANT,
        type: "error",
        content: "Hệ thống đang gặp sự cố, bạn thử lại sau nhé!",
        createdAt: new Date().toISOString()
      };
      storageMesage.addToMessages(dataError)
      setMessages(prev => [...prev, dataError]);
      setThinking(false)
    }
  };


  return (
    <>
      <div className="h-[135px] w-full  bg-[#326e51]"></div>

      <div
        className="fixed bottom-0 left-0 right-0 top-[135px] flex items-center justify-center p-6"
        style={{
          background: "linear-gradient(180deg, #004d3d 0%, #d1dfdb 40%, #f4f7f6 100%)",
        }}
      >
        <div
          className="w-full max-w-[900px] h-full flex flex-col rounded-[32px] overflow-hidden"
          style={{
            background: "rgba(255, 255, 255, 0.25)",
            backdropFilter: "blur(25px)",
            WebkitBackdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.4)",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
          }}
        >
          {/* Khu vực tin nhắn */}
          <div className="flex-1 overflow-y-auto px-10 py-8 flex flex-col gap-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {messages.length > 0 ? (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[80%] ${msg.role === ROLE_USER
                    ? "self-end flex-row-reverse"
                    : "self-start flex-row"
                    }`}
                >
                  {msg.role === ROLE_ASSISTANT && (
                    <img
                      src="https://dongphucpanda.vn/wp-content/uploads/2025/05/logo-thuong-hieu-hasaki.jpg"
                      alt="Hasaki Logo"
                      className="w-9 h-9 rounded-full object-cover shrink-0"
                      style={{ border: "1px solid rgba(255,255,255,0.3)" }}
                    />
                  )}

                  {/* Bong bóng tin nhắn - Đã tích hợp Markdown */}
                  <div
                    className="px-5 py-4 text-[15px] leading-relaxed shadow-sm "
                    style={
                      msg.role === ROLE_USER
                        ? {
                          background: msg.type === "error" ? "rgba(220,53,53,0.75)" : "#3a6351",
                          color: "#fff",
                          borderRadius: "24px 24px 4px 24px",
                        }
                        : {
                          background: msg.type === "error" ? "rgba(255,200,200,0.85)" : "rgba(255, 255, 255, 0.82)",
                          color: msg.type === "error" ? "#c0392b" : "#333",
                          borderRadius: "4px 24px 24px 24px",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                        }
                    }
                  >
                    {msg.role === ROLE_ASSISTANT ? (
                      <div className="markdown-content">
                        <ReactMarkdown
                          components={{
                            p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
                            ul: ({ node, ...props }) => <ul className="list-disc ml-4 mb-2" {...props} />,
                            ol: ({ node, ...props }) => <ol className="list-decimal ml-4 mb-2" {...props} />,
                            li: ({ node, ...props }) => <li className="mb-1" {...props} />,
                            strong: ({ node, ...props }) => <strong className="font-bold" {...props} />,
                          }}
                        >
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <div className="whitespace-pre-wrap">{msg.content}</div>
                    )}

                    <div
                      className="text-[10px] mt-2 opacity-60 font-medium"
                      style={{ textAlign: msg.role === ROLE_USER ? "right" : "left" }}
                    >
                      {new Date(msg.createdAt).toLocaleTimeString("vi-VN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-white/70 mt-10 text-sm italic">
                Bắt đầu cuộc trò chuyện với Hasaki AI...
              </div>
            )}
            {isThinking == true && (
              <div
                className={`flex gap-3 max-w-[80%]
                    self-start flex-row items-center }`}
              >
                <img
                  src="https://dongphucpanda.vn/wp-content/uploads/2025/05/logo-thuong-hieu-hasaki.jpg"
                  alt="Hasaki Logo"
                  className="w-9 h-9 rounded-full object-cover shrink-0"
                  style={{ border: "1px solid rgba(255,255,255,0.3)" }}
                />
                {/* Bong bóng tin nhắn - Đã tích hợp Markdown */}
                <div
                  className="px-6 py-3 text-[15px] leading-relaxed shadow-sm flex items-center gap-1"
                  style={{
                    background: "rgba(255, 255, 255, 0.82)",
                    color: "#333",
                    borderRadius: "24px 24px 24px 24px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.4)" // Thêm viền nhẹ cho đẹp
                  }}
                >
                  {/* Hiệu ứng 3 dấu chấm nhảy */}
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>


                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Khu vực nhập liệu */}
          <form
            onSubmit={handleSubmit}
            className="px-10 py-6 flex items-center gap-5"
            style={{ borderTop: "1px solid rgba(255, 255, 255, 0.3)" }}
          >
            <div className="flex gap-4 text-black shrink-0">
              <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-gray-600 transition-colors text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.172a2 2 0 001.414-.586l.828-.828A2 2 0 018.828 5h6.344a2 2 0 011.414.586l.828.828A2 2 0 0019.828 7H20a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-[9px] font-bold uppercase tracking-tighter">Photo</span>
              </div>
              <div className="flex flex-col items-center gap-1 cursor-pointer hover:text-gray-600 transition-colors text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-[9px] font-bold uppercase tracking-tighter">Emoji</span>
              </div>
            </div>

            <div
              className="flex-1 flex items-center gap-2 px-5 py-1.5 rounded-full"
              style={{
                background: "rgba(255, 255, 255, 0.5)",
                border: "1px solid rgba(255, 255, 255, 0.6)",
                boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
              }}
            >
              <input
                type="text"
                name="message"
                placeholder="Hỏi Hasaki về sức khỏe & làm đẹp..."
                autoComplete="off"
                className="flex-1 bg-transparent border-none outline-none text-[15px] text-gray-700 placeholder-gray-500"
              />
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 rounded-full text-white text-[15px] font-medium transition-all hover:opacity-90 active:scale-95"
                style={{ background: "#3a6351" }}
              >
                Send
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
export default ChatBot