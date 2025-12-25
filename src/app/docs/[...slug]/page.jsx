import { notFound } from 'next/navigation';
import { getDocData, getAllDocSlugs } from '@/lib/docs';
import Markdown from 'react-markdown'
// ساخت تمام صفحات به صورت استاتیک در زمان بیلد
export async function generateStaticParams() {
  const slugs = getAllDocSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

// کامپوننت صفحه داینامیک
export default async function DocPage({ params }) {
  const { slug } = await params;
  const docData = await getDocData(slug);

  // اگر سندی پیدا نشد، صفحه 404 را نمایش بده
  if (!docData) {
    notFound();
  }

  return (
    <article className="prose prose-lg dark:prose-invert max-w-none">
      <h1>{docData.frontmatter.title}</h1>
      <Markdown>{docData.contentHtml}</Markdown>
    </article>
  );
}