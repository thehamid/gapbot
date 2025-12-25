"use client";
import { useEffect, useState } from "react";
import { Button, Layout, Menu, Tooltip } from "antd";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLayout } from "@/context/LayoutContext";
import axios from "axios";
import { BASE_URL } from "@/utils/config";
import { Notebook } from "lucide-react";
import { Sparkle } from "lucide-react";
import { MessageCircle } from "lucide-react";
import { LogOut } from "lucide-react";
import { User } from "lucide-react";
import { Info } from "lucide-react";
import Image from "next/image";
const { Content, Sider } = Layout;

function getItem(label, key, icon, children) {
  return {
    key,
    icon,
    children,
    label,
  };
}

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [conversationsLoaded, setConversationsLoaded] = useState(false);
  const { user, logout, token } = useAuth();
  const { conversationsList, setConversationsList } = useLayout([]);

  useEffect(() => {

    if (user?.id && token && !conversationsLoaded) {
      axios
        .get(`${BASE_URL}/chat?user_id=${user.id}`, {
          headers: {
            Authorization: token,
          },
        })
        .then((res) => {
          setConversationsList(res.data);
          setConversationsLoaded(true); 
        })
        .catch((err) => {
          console.error("Failed to fetch conversations:", err);
          setConversationsLoaded(true); 
        });
    }
  }, [user?.id, token, conversationsLoaded, setConversationsList]); 


  const logout_handller =()=>{
    setConversationsList([]);
    logout()
  }

    const isProOrHigher = user?.plan === 'PRO' || user?.plan === 'ENTERPRISE'


  const topitems = [
    getItem(<Link href={"/"}> گپ جدید </Link>, "/newchat", <Sparkle />),
    getItem(
      <Link href={"/"}>گپ ها</Link>,
      "/chat",
      <MessageCircle />,
      conversationsList.map((conv) =>
        getItem(
          <Tooltip title={conv.title}>
            <Link href={`/chat/${conv.id}`}>{conv.title}</Link>
          </Tooltip>,
          `/chat/${conv.id}`
        )
      )
    ),
    getItem(
      <Link href={"/docs/getting-started/introduction"}> مستندات </Link>,
      "/docs/getting-started/introduction",
      <Notebook />
    ),

    getItem(<Link href={"/about"}> درباره من </Link>, "/about", <Info />),
  ];

  const buttomitems = [
    getItem(
      user ? (
        <Link href={`/profile/${user?.username}`}>{user?.name}</Link>
      ) : (
        <Link href={"/login"}>ورود و ثبت نام</Link>
      ),
      "/profile",
      <User />
    ),

    {
      key: "exit",
      icon:user &&<LogOut/>,
      label:user && (
        <Button type="text" onClick={() => logout_handller()}>
             <Link href="/login">خروج</Link> 
        </Button>
      ),
    },
  ];

  return (
    <Layout>
      <Sider
        theme="dark"
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        style={{
          background: "var(--background)",
        }}
      >
        <div
          style={{ textAlign: "-webkit-center" }}
          className="w-100 text-center mt-5 mb-5 ml-2 mr-2"
        >
          <Image src="/logo.png" width={64} height={64} alt="gapbot"  className="mb-2"/>

             {isProOrHigher && user?.id ? (
        <Link href="/pricing" className="px-2 py-1 rounded-md bg-teal-700 text-gray-100">PRO </Link>
      ): !isProOrHigher  && user?.id ?
      ( <Link  href="/pricing" className="px-2 py-1 rounded-md  bg-slate-500 text-gray-100">FREE </Link>):
      ("")
      
      }
        </div>
        <Menu
          theme="dark"
          mode="inline"
          items={topitems}
          style={{
            background: "var(--background)",
          }}
        />

        <Menu
          theme="dark"
          mode="inline"
          items={buttomitems}
          style={{
            background: "var(--background)",
            marginTop: "20px",
          }}
        />
      </Sider>

      <Layout
        style={{
          background: "var(--background)",
        }}
      >
        <Content>{children}</Content>
      </Layout>
    </Layout>
  );
};
export default MainLayout;
