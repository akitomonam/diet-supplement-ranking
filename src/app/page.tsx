import products from "@/data/products.json";
import type { Product } from "@/types/product";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SelectionGuide from "@/components/SelectionGuide";
import TopRanking from "@/components/TopRanking";
import ComparisonTable from "@/components/ComparisonTable";
import ProductList from "@/components/ProductList";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  const typedProducts = products as Product[];

  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <SelectionGuide />
        <TopRanking products={typedProducts} />
        <ComparisonTable products={typedProducts} />
        <ProductList products={typedProducts} />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
