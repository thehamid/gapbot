import { GlobalOutlined, InstagramOutlined, LinkedinOutlined, MailOutlined } from '@ant-design/icons'
import Link from 'next/link'

function About() {
  return (
  <main className="p-8 min-h-screen text-gray-50">
      <h1 className="text-3xl font-bold  mb-8">درباره من</h1>
<div className="leading-loose">
  <h2 className="text-2xl font-bold  mb-8"> من حمید امینی هستم؛</h2>
<p>
توسعه‌دهنده فرانت‌اند و طراح وب‌سایت‌های مدرن با تمرکز بر طراحی‌های مینیمال و تجربه‌محور.
</p>
<p>
به‌نظر من یک وب‌سایت خوب فقط ظاهر زیبا ندارد؛
بلکه باید سریع، کاربردی، دقیق و هماهنگ با هویت برند باشد. به همین دلیل در پروژه‌هایم تلاش می‌کنم تعادل کاملی بین طراحی بصری، تجربه کاربری و اجرای فنی استاندارد ایجاد کنم.
</p>
<p>
حوزه تخصصی من طراحی و توسعه رابط کاربری با استفاده از تکنولوژی‌های روز مانند React، Next.js و سیستم‌های مدرن استایل‌دهی است. در کنار کدنویسی، به مفاهیمی مثل UI/UX، تایپوگرافی، جزئیات بصری، انیمیشن‌های ظریف و بهینه‌سازی عملکرد توجه ویژه‌ای دارم.
</p>
<p>
من به مینیمالیسم، سادگی هوشمندانه و جزئیات دقیق باور دارم. حذف عناصر اضافی و تمرکز روی آنچه واقعاً مهم است، هسته اصلی فلسفه طراحی من را شکل می‌دهد.
</p>
<p>
در کنار اجرای پروژه‌ها، علاقه‌مندم تجربیات، آموخته‌ها و بینش‌های خودم را در مسیر طراحی و توسعه وب به اشتراک بگذارم و به رشد دیگران در این مسیر کمک کنم.
</p>
<p>
هدف من ساخت وب‌سایت‌هایی است که فقط «دیده» نشوند،
بلکه حس شوند، اعتماد بسازند و ماندگار باشند.
</p>
</div>

<h2 className='text-2xl font-bold p-2'>راه‌های ارتباطی</h2> 

اگر علاقه‌مند به همکاری، مشاوره یا گفت‌وگو هستید، خوشحال می‌شوم در ارتباط باشیم:

 <h4 className='p-2'> <MailOutlined/> ایمیل: <Link href="mailto:hamidamini.ir@gmail.com">[hamidamini.ir@gmail.com]</Link> </h4> 
<h4 className='p-2'> <LinkedinOutlined/> لینکدین: <Link href="linkedin.com/in/thehamid">thehamid</Link></h4>
<h4 className='p-2'> <InstagramOutlined/> اینستاگرام: <Link href="https://instagram.com/hamidamini.ir">hamidamini.ir</Link> </h4>
<h4 className='p-2'> <GlobalOutlined/> وب‌سایت: <Link href="https://hamidamini.ir" target='_blank'>hamidamini.ir</Link> </h4>





    </main>
  )
}

export default About