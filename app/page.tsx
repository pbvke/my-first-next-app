import Link from 'next/link';

const posts = [
  {
    slug: 'nextjs-vvedenie',
    title: 'Введение в Next.js',
    description: 'Что даёт Next.js и как устроен App Router.',
  },
  {
    slug: 'react-osnovy',
    title: 'Основы React',
    description: 'Коротко о компонентах и интерактивности.',
  },
];

export default function HomePage() {
  return (
    <main className="page">
      <p className="eyebrow">Заметки о веб-разработке</p>
      <h1>Главная</h1>
      <p>Небольшой блог, созданный во время знакомства с Next.js.</p>
      <section className="postList" aria-label="Статьи">
        {posts.map((post) => (
          <article className="postCard" key={post.slug}>
            <h2>
              <Link className="postLink" href={`/blog/${post.slug}`}>
                {post.title}
              </Link>
            </h2>
            <p>{post.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
