import { Article } from "@/generated/prisma";
import Link from "next/link";

interface ArticlitemProps {
  article: Article;
}
const Articlitem = ({ article }: ArticlitemProps) => {
  return (
    <div
      className=" p-5 rounded-lg my-1 shadow-lg border-2 border-gray-400 hover:bg-slate-200 w-full md:w-2/5 lg:w-1/4 "
      key={article.id}
    >
      <h3 className="text-x1 font-bold text-gray-900">{article.title}</h3>
      <p className="my-2 text-xl text-grey-700 p-1 line-clamp-1">
        {article.description}
      </p>
      <Link
        className="text-x1 bg-purple-800 w-full block text-center p-1 text-white rouded-lg "
        href={`/articles/${article.id}`}
      >
        Read More
      </Link>
    </div>
  );
};

export default Articlitem;
