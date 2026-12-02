import Link from 'next/link';
import { notFound } from 'next/navigation';

const posts: Record<string, { title: string; text: string }> = {
  'nextjs-vvedenie': {
    title: 'Введение в Next.js',
    text: 'Next.js — фреймворк для React с маршрутизацией и рендерингом страниц.',
  },
  'react-osnovy': {
    title: 'Основы React',
    text: 'React помогает создавать интерфейсы из независимых компонентов.',
  },
};

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) notFound();

  return (
    <main className="page">
      <p className="eyebrow">Статья</p>
      <article>
        <h1>{post.title}</h1>
        <p>{post.text}</p>
      </article>
      <p><Link href="/">Вернуться к статьям</Link></p>
    </main>
  );
}
