import Image from "next/image";
import { TiTick } from "react-icons/ti";

import Link from "next/link";
import Header from "./component/header/Header";
import Hero from "./component/home/Hero";
import WebHostingPlan from "./component/home/WebHostingPlan";
export default function HomePage() {
  return (
    <section>
      <Hero />
      <h2 className="text-center mt-10 text-3xl font-bold">
        Chose Your Web Hosting
      </h2>
      <div className="container m-auto flex justify-center items-center my-7 flex-wrap md:gap-7">
        <WebHostingPlan />
        <WebHostingPlan />
        <WebHostingPlan />
      </div>
    </section>
  );
}
