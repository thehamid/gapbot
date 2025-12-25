import fs from 'fs';
import path from 'path';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeHighlight from 'rehype-highlight';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), '/src/content');

// خواندن تمام مسیرهای فایل‌های .md برای ساخت صفحات استاتیک
export function getAllDocSlugs() {
  const getAllFiles = (dir, basePath = '') => {
    let slugs = [];
    const items = fs.readdirSync(dir);
    for (const item of items) {
      const fullPath = path.join(dir, item);
      if (fs.statSync(fullPath).isDirectory()) {
        slugs = slugs.concat(getAllFiles(fullPath, `${basePath}/${item}`));
      } else if (item.endsWith('.md')) {
        const slug = `${basePath}/${item.replace(/\.md$/, '')}`.replace(/^\//, '');
        slugs.push(slug.split('/'));
      }
    }
    return slugs;
  };
  return getAllFiles(contentDirectory);
}

// خواندن داده‌های یک فایل خاص بر اساس slug
export async function getDocData(slug) {
  const fullPath = path.join(contentDirectory, `${slug.join('/')}.md`);
  try {
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    const processedContent = await remark()
      .use(remarkGfm)
      .use(rehypeSlug)
      .use(rehypeHighlight)
      .process(content);
    return {
      slug,
      frontmatter: data,
      contentHtml: processedContent.toString(),
    };
  } catch (error) {
    return null;
  }
}

// ساخت داده‌های سایدبار
export function getSidebarData() {
    const sidebar = [];
    const items = fs.readdirSync(contentDirectory, { withFileTypes: true });
    for (const item of items) {
        if (item.isDirectory()) {
            const categoryPath = path.join(contentDirectory, item.name);
            const categoryFiles = fs.readdirSync(categoryPath).filter(file => file.endsWith('.md'));
            const categoryData = {
                title: item.name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                items: []
            };
            for (const file of categoryFiles) {
                const filePath = path.join(categoryPath, file);
                const fileContent = fs.readFileSync(filePath, 'utf8');
                const { data } = matter(fileContent);
                const slug = file.replace(/\.md$/, '');
                categoryData.items.push({ title: data.title || slug, slug: `${item.name}/${slug}` });
            }
            sidebar.push(categoryData);
        }
    }
    return sidebar;
}