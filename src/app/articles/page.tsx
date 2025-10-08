import { Article } from "@/generated/prisma";
import Articlitem from "../component/articles/Articlitem";
import Pagination from "../component/articles/Pagination";
import SearchArticleInput from "../component/articles/SearchArticlInput";
import { getArticles, getArticlesCount } from "@/aoiCalls/articleApiCall";
import { ARTICLE_PER_PAGE } from "../utils/constants";
import { Metadata } from "next";

interface ArticlesPageprops {
  searchParams: { pageNumber: string };
}

const ArticlesPage = async ({ searchParams }: ArticlesPageprops) => {
  const { pageNumber } = searchParams;
  const articles: Article[] = await getArticles(pageNumber);
  const count: number = await getArticlesCount();

  const pages = Math.ceil(count / ARTICLE_PER_PAGE);
  console.log(searchParams);
  return (
    <section className="container m-auto px-5 fix-height">
      <SearchArticleInput />
      <div className="flex items-center justify-center flex-wrap gap-7">
        {articles.map((item) => (
          <Articlitem article={item} key={item.id} />
        ))}
      </div>
      <Pagination
        pageNumber={parseInt(pageNumber)}
        route="/articles"
        pages={pages}
      />
    </section>
  );
};

export default ArticlesPage;

export const metadata: Metadata = {
  title: "Articles Page",
  description: "Articles about programming",
};
