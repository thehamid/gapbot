# نصب و راه‌اندازی

برای شروع کار با **گپ‌بات**، شما نیازی به نصب نرم‌افزار محلی ندارید — گپ‌بات به‌صورت سرویس ابری (Cloud-based) ارائه می‌شود. تنها کافی است یک کلید API دریافت کرده و از طریق endpoint مربوطه با آن تعامل کنید.

## 1. ثبت‌نام و دریافت API Key

1. به [داشبورد توسعه‌دهندگان گپ‌بات](https://developer.gapbot.ai) مراجعه کنید.
2. یک حساب کاربری ایجاد کنید.
3. در بخش **API Keys**، یک کلید جدید ایجاد کنید.
4. کلید خود را در جایی امن ذخیره کنید (مثلاً در متغیرهای محیطی).

## 2. ارسال اولین درخواست

شما می‌توانید از هر ابزار HTTP مانند `curl` یا کتابخانه‌هایی مثل `axios` (JavaScript) یا `requests` (Python) استفاده کنید.

مثال با `curl`:

```bash
curl https://api.gapbot.ai/v1/chat \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "سلام! اسمت چیه؟"}
    ]
  }'
```
  اگر همه چیز درست باشد، پاسخی مشابه زیر دریافت خواهید کرد:

  {
  "id": "chatcmpl-12345",
  "object": "chat.completion",
  "created": 1702900000,
  "model": "gapbot-v2",
  "choices": [{
    "message": {
      "role": "assistant",
      "content": "سلام! من گپ‌بات هستم — چت‌بات هوش مصنوعی شما! 😊"
    },
    "finish_reason": "stop"
  }]
}