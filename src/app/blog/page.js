import DesignPage from "@/components/site/DesignPage";
import { getBlogs } from "@/lib/blogs-api";
import { blogListPage } from "@/lib/design/blog";
import { PAGES, pageMetadata } from "@/lib/design/pages";

const page = PAGES.blog;

export const metadata = pageMetadata(page);

export default async function BlogPage() {
  const blogs = await getBlogs();
  return <DesignPage cur={page.cur} html={blogListPage(blogs)} where={page.file} />;
}
