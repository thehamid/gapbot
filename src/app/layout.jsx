
import "./globals.css"
import "./fonts.css"
import '@ant-design/v5-patch-for-react-19';
import { AntdRegistry } from "@ant-design/nextjs-registry"
import MainLayout from "@/components/MainLayout"
import { AuthProvider } from "@/context/AuthContext";
import { LayoutProvider } from "@/context/LayoutContext";
import { ConfigProvider } from 'antd';
import theme from '@/theme/themeConfig';

export const metadata = {
  title: "GapBot",
  description: "A chat bot with AI",
}

export default function RootLayout({
  children,
  modal
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-zinc-900">

 <ConfigProvider theme={theme}>
        <AntdRegistry>
          <AuthProvider>
            <LayoutProvider>
              <MainLayout>
                {children}
                 {modal}
              </MainLayout>
            </LayoutProvider>
          </AuthProvider>
        </AntdRegistry>
</ConfigProvider>
      </body>
    </html>

  )
}
