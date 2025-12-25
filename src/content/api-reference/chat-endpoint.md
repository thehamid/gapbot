# Chat Endpoint

این endpoint اصلی‌ترین رابط برای ارسال پیام و دریافت پاسخ از گپ‌بات است.

## درخواست

**URL**: `POST https://api.gapbot.ai/v1/chat`  
**نیازمند احراز هویت**: بله

### بدنه درخواست (Request Body)

| فیلد        | نوع     | الزامی | توضیحات |
|-------------|----------|--------|--------|
| `message`   | string   | بله    | متن پیام کاربر |
| `conversation_id` | string | خیر | برای پیگیری یک مکالمه طولانی‌مدت |
| `model`     | string   | خیر    | مدل مورد استفاده (پیش‌فرض: `gapbot-pro`) |

### مثال درخواست

```json
{
  "message": "هوش مصنوعی چیست؟",
  "conversation_id": "conv-12345",
  "model": "gapbot-lite"
}