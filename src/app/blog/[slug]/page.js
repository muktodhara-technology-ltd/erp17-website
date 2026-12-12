import { notFound } from "next/navigation";
import DesignPage from "@/components/site/DesignPage";
import { getBlogDetails, getBlogs } from "@/lib/blogs-api";
import { blogArticlePage } from "@/lib/design/blog";
import { pageMetadata } from "@/lib/design/pages";

const PAGE_DESC = "The ERP17 blog — practical tips for running a business in Bangladesh.";

export async function generateStaticParams() {
  const blogs = await getBlogs().catch(() => []);
  return blogs.map((blog) => ({ slug: String(blog.id) }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = Number.isFinite(Number(slug)) ? await getBlogDetails(Number(slug)) : null;
  if (!blog) return {};
  return pageMetadata({
    titleEn: `${blog.title} — ERP17 Blog`,
    titleBn: `${blog.title} — ERP17 ব্লগ`,
    desc: blog.excerpt?.slice(0, 200) || PAGE_DESC,
    route: `/blog/${blog.id}/`,
  });
}

export default async function BlogDetailsPage({ params }) {
  const { slug } = await params;
  const blogId = Number(slug);
  if (!Number.isFinite(blogId)) notFound();

  const [blog, blogs] = await Promise.all([getBlogDetails(blogId), getBlogs()]);
  if (!blog) notFound();

  return <DesignPage cur="blog" html={blogArticlePage(blog, blogs)} where={`blog/${blogId}`} />;
}
