'use client'

import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { Check, X } from 'lucide-react'
import { Button, message } from 'antd'
import '@ant-design/v5-patch-for-react-19';
import { useState } from 'react'

// ۱. تعریف داده‌های ثابت پلن‌ها (بدون تغییر)
const plansData = [
  {
    id: 'FREE',
    name: 'رایگان',
    price: '۰',
    period: 'همیشگی',
    features: [
      { text: 'دسترسی به مدل پایه', included: true },
      { text: '۱۰۰ پیام در ماه', included: true },
      { text: 'پشتیبانی از طریق ایمیل', included: false },
      { text: 'دسترسی به API', included: false },
      { text: 'ذخیره‌سازی نامحدود تاریخچه', included: false },
    ],
    highlighted: false,
  },
  {
    id: 'PRO',
    name: 'حرفه‌ای',
    price: '۲۹,۰۰۰',
    period: 'ماهانه',
    features: [
      { text: 'دسترسی به مدل پیشرفته', included: true },
      { text: 'پیام نامحدود', included: true },
      { text: 'پشتیبانی ۲۴/۷', included: true },
      { text: 'دسترسی به API', included: true },
      { text: 'ذخیره‌سازی نامحدود تاریخچه', included: true },
    ],
    highlighted: true,
  },
  {
    id: 'ENTERPRISE',
    name: 'سازمانی',
    price: 'تماس با ما',
    period: 'سفارشی',
    features: [
      { text: 'تمام ویژگی‌های پلن حرفه‌ای', included: true },
      { text: 'مدل‌های اختصاصی', included: true },
      { text: 'مدیریت تیم و کاربران', included: true },
      { text: 'SLA و پشتیبانی ویژه', included: true },
      { text: 'قرارداد و سفارشی‌سازی', included: true },
    ],
    highlighted: false,
  },
];

// ۲. کامپوننت اصلی صفحه قیمت‌گذاری
export default function PricingPage() {
  const { user, token, login } = useAuth(); // توکن و تابع login را هم دریافت می‌کنیم
  const router = useRouter();
  const [messageApi, contextHolder] = message.useMessage();
  // State برای مدیریت اینکه کدام دکمه در حال لودینگ است
  const [upgradingPlanId, setUpgradingPlanId] = useState(null);

  // ۳. تابع مدیریت کلیک روی دکمه ارتقا (async)
  const handleUpgradeClick = async (planId) => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (planId === 'ENTERPRISE') {
      messageApi.info('برای اطلاعات بیشتر درباره پلن سازمانی با ما تماس بگیرید.');
      return;
    }

    // اگر روی پلن فعلی کلیک شد، کاری نکن
    if (user.plan === planId) {
      return;
    }

    // شروع لودینگ برای این پلن خاص
    setUpgradingPlanId(planId);

    try {
      // فراخوانی API برای ارتقا
      const response = await fetch('/api/user/upgrade-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ plan: planId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      // نمایش پیام موفقیت
      messageApi.success(`پلن شما با موفقیت به ${data.plan} تغییر یافت!`);

      login(token,data);

    } catch (error) {
      console.error('Upgrade failed:', error);
      messageApi.error(error.message || 'ارتقا پلن با خطا مواجه شد.');
    } finally {
      // پایان لودینگ
      setUpgradingPlanId(null);
    }
  };

  return (
    <main className="bg-zinc-900 py-16 h-screen">
      {contextHolder}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-slate-300 sm:text-5xl">
            پلن‌های قیمتی ما
          </h1>
          <p className="mt-4 text-xl text-gray-200">
            پلنی را انتخاب کنید که متناسب با نیازهای شما باشد.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {plansData.map((plan) => {
            // ۴. بررسی وضعیت هر کارت
            const isCurrentPlan = user?.plan === plan.id;
            const isLoading = upgradingPlanId === plan.id;

            // تعیین متن دکمه بر اساس وضعیت
            let buttonText = 'شروع کنید';
            if (isCurrentPlan) {
              buttonText = 'پلن فعلی شما';
            } else if (user) {
              buttonText = 'ارتقا دهید';
            }
            if (plan.id === 'ENTERPRISE') {
              buttonText = 'تماس با فروش';
            }

            return (
              <div
                key={plan.id}
                className={`bg-zinc-800 rounded-2xl shadow-lg p-8 flex flex-col justify-between ${plan.highlighted ? 'ring-2 ring-blue-500 scale-105' : ''} transition-all duration-300`}
              >
                <div>
                  <h3 className="text-2xl font-bold text-slate-300">{plan.name}</h3>
                  <p className="mt-4">
                    {plan.id !== 'ENTERPRISE' && (
                      <span className="text-4xl font-bold text-white">{plan.price}</span>
                    )}
                    <span className="text-lg text-gray-400"> / {plan.period}</span>
                  </p>
                  <ul className="mt-8 space-y-4">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-500 ml-3 flex-shrink-0" />
                        ) : (
                          <X className="w-5 h-5 text-red-400 ml-3 flex-shrink-0" />
                        )}
                        <span className={`${feature.included ? 'text-gray-200' : 'text-gray-500'}`}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* ۵. دکمه با وضعیت‌های مختلف */}
                <Button
                  type={isCurrentPlan ? 'default' : plan.highlighted ? 'primary' : 'default'}
                  size="large"
                  className="mt-8 w-full "
                  disabled={isCurrentPlan || isLoading}
                  loading={isLoading}
                  onClick={() => handleUpgradeClick(plan.id)}
                >
                  {buttonText}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}