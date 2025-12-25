"use client";
import { useState, useEffect, Suspense } from "react";
import axios from "axios";
import { BASE_URL } from "@/utils/config";
import { message, Skeleton, Spin } from "antd";
import { useAuth } from "@/context/AuthContext";
import { useLayout } from "@/context/LayoutContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { CopyOutlined, DeleteOutlined } from "@ant-design/icons";
import { Share, ArrowUpCircle } from 'lucide-react'; 

export const ChatSection = ({ chatId }) => {
  const [messages, setMessages] = useState([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [input, setInput] = useState("");
  const [loadMessages, setLoadMessages] = useState(false);
  const [loadBotResponse, setLoadBotResponse] = useState(false);
  const { user, token } = useAuth();
  const { setConversationsList } = useLayout();
  const router = useRouter();
 const [usage, setUsage] = useState({ plan: 'FREE', used: 0, limit: 100 });
  const [usageLoading, setUsageLoading] = useState(true);



  // تابع برای دریافت وضعیت مصرف
  const fetchUsage = async () => {
    if (!token) return;
    try {
      setUsageLoading(true);
      const res = await fetch('/api/user/usage', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setUsage(data);
    } catch (error) {
      console.error("Failed to fetch usage:", error);
    } finally {
      setUsageLoading(false);
    }
  };


  useEffect(() => {

    if (token) {
      fetchUsage();
    }
  }, [token]); 


  useEffect(() => {

    if (token) {
      fetchUsage();
    }
  }, [user?.plan]); 




  const handleSendMessage = () => {
    if (input.trim() === "") return;


    if (!user) {
      router.push('/login')
      return
    }

     setLoadBotResponse(true);
    if (chatId) {
      axios
        .post(
          `${BASE_URL}/chat/${chatId}/message`,
          {
            conv_id: parseInt(chatId),
            sender: "USER",
            content: input,
          },
          {
            headers: {
              Authorization: token,
            },
          }
        )
        .then((res) => {
          //console.log(res);
          setMessages(res.data.messages);
          setLoadBotResponse(false);
          fetchUsage();
        })
        .catch((err) => {
          console.log(err);
          setLoadBotResponse(false);
        });
    } else {
      axios
        .post(
          `${BASE_URL}/chat`,
          {
            user_id: parseInt(user.id),
            content: input,
          },
          {
            headers: {
              Authorization: token,
            },
          }
        )
        .then((res) => {
          //console.log(res);
          // setMessages(res.data.messages);
          setConversationsList(res.data.conversations);
          router.push(`/chat/${res.data.conversations[0].id}`);
          setLoadBotResponse(false);
          fetchUsage();
        })
        .catch((err) => {
          console.log(err);
          setLoadBotResponse(false);
        });
    }

    setInput("");
  };

  useEffect(() => {
    if (chatId && loadMessages === false && messages.length === 0) {
      // console.log("Fetch Messages")
      setLoadMessages(true);
      axios
        .get(`${BASE_URL}/chat/${chatId}`, {
          headers: {
            Authorization: token,
          },
        })
        .then(
          (res) => {
            //console.log(res);
            setMessages(res.data.messages);
            setLoadMessages(false);
          },
          
        )
        .catch((err) => {
          if (err.response.data.error === "CONVERSATION_NOT_FOUND") {
            messageApi.error(err.response.data.message);
          }
          setLoadMessages(false);
          // console.log(err.response.data.error);
        });
    }
  }, [chatId, token, loadMessages, messages.length, messageApi]);

  const isPersian = (text) => {
    return /[\u0600-\u06FF]/.test(text);
  };


  // تابع برای اشتراک‌گذاری
  const handleShare = async () => {
    if (!chatId || !token) return;

    try {
      // درخواست POST به API جدید
      const response = await fetch(`/api/chat/${chatId}/share`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Share failed with status:', response.status, errorText);
        throw new Error('Failed to create share link.');
      }

      const { shareUrl } = await response.json(); // لینک کوتاه را از پاسخ بگیر

      // کپی کردن لینک در کلیپ‌بورد
      await navigator.clipboard.writeText(shareUrl);
      
      messageApi.success('لینک اشتراک‌گذاری با موفقیت کپی شد!');

    } catch (error) {
      console.error('Share failed:', error);
      messageApi.error('اشتراک‌گذاری با خطا مواجه شد.');
    }
  };



  function cleanMarkdownContent(content) {
  let cleanedContent = content.replace(/\*\*|\n/g, ' ');
  cleanedContent = cleanedContent.replace(/\s+/g, ' ').trim();
  return cleanedContent;
}

  return (
    <div className="flex flex-col justify-center overflow-hidden items-center h-screen bg-zinc-900 text-zinc-100 w-full">
      {contextHolder}
       {/* دکمه اشتراک‌گذاری */}
       {chatId &&  <button
        onClick={handleShare}
        className="fixed top-8 left-20 z-50 p-2 bg-zinc-700 rounded-full hover:bg-zinc-600 transition"
        title="اشتراک‌گذاری گفتگو"
      >
        <Share className="w-6 h-6" />
      </button> }
     
      <Suspense fallback={<Spin spinning={loadMessages} />}>
        <div className="flex overflow-y-scroll overflow-x-hidden z-10 flex-col flex-auto items-center justify-between pb-2.5 lg:px-60 mt-6  w-full max-w-full h-0 scrollbar-hidden">
          {!chatId && loadMessages === false && messages.length === 0 && <h1 className="mt-24 text-4xl font-bold">گپ بات، بپرس، هر آنچه نمی دانی</h1>}
          <Skeleton loading={loadBotResponse} active paragraph={{ rows: 1 }}  >
            {messages.map((message, index) => {
              return (
                <div
                  key={index}
                  className={`${
                    message.sender === "BOT" ? "w-[700px]" : "bg-zinc-700 max-w-xs"
                  } rounded-lg p-3 mb-3 w-fit `}
                  style={{
                    alignSelf: message.sender === "BOT" ? "flex-end" : "flex-start",
                    whiteSpace: "pre-wrap",
                    direction: isPersian(message.content) ? "rtl" : "ltr",
                  }}
                >
                  {message.sender=== "BOT" && (<Image src="/logo.png" width={24} height={24} alt="bot" className="p-1" />)}
                  {/* <ReactMarkdown
                    components={{
                      br: ({ node }) => <br />,
                    }}
                  >
                    {(message.content)}
                    
                  </ReactMarkdown> */}
                  <p className="leading-loose"> {cleanMarkdownContent(message.content)}</p>
                    <small className="text-zinc-500">{new Date(message.created).toLocaleTimeString()}</small>
                    <div className="flex gap-4 p-2 text-sm text-zinc-400"><CopyOutlined/><DeleteOutlined/></div>
                </div>
              );
            })}
          </Skeleton>
        </div>
      </Suspense>

      <div className=" lg:w-[700px] w-full mx-auto mb-24 px-4 py-3">
           {/* نمایش وضعیت مصرف */}
        {!usageLoading && user && (
          <div className="text-xs text-gray-400 mb-2 text-center">
            {usage?.plan !== 'FREE' 
              ? `پلن ${usage?.plan} (نامحدود)` 
              : `استفاده شده: ${usage.used} / ${usage.limit} پیام`
            }
          </div>
        )}
        <div className="relative flex items-center">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="چطور میتونم بهت کمک کنم؟"
            className="flex-1 h-44 px-2 py-3 rounded-lg border-none bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400 pr-12 chat-input text-right"
            style={{ direction: isPersian(input) ? "rtl" : "ltr" }}
          />
          <button
            onClick={loadBotResponse ? () => {} : handleSendMessage}
            className="absolute left-2 bottom-1 bg-gray-400 text-white p-2 rounded-full hover:bg-zinc-700 transition"
            disabled={loadBotResponse}
          >
            <ArrowUpCircle className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatSection;
