import ChatSection from '@/components/ChatSection'
import Modal from '@/components/Modal'

// این صفحه در مدال نمایش داده می‌شود
export default async function InterceptedChatPage({ params }) {
  const { chatId } = await params;

  return (
    <Modal>
      <ChatSection chatId={chatId} />
    </Modal>
  )
}