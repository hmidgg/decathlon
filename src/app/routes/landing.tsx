import { QueryClient } from '@tanstack/react-query';

import { TopBar } from '@/components/layouts/top-bar';
import { Head } from '@/components/seo';
import { getProductsQueryOptions } from '@/features/products/api/get-products';
import { ProductsList } from '@/features/products/components/products-list';

export const clientLoader = (queryClient: QueryClient) => async () => {
  const query = getProductsQueryOptions();
  return (
    queryClient.getQueryData(query.queryKey) ??
    (await queryClient.fetchQuery(query))
  );
};

const LandingRoute = () => {
  return (
    <>
      <Head description="Une fiche produit qui change de forme selon l’article et le visiteur." />
      <TopBar />
      <main
        id="contenu"
        className="mx-auto max-w-5xl px-4 pb-20 pt-12 sm:pt-16"
      >
        <header className="mb-10 max-w-2xl">
          <h1 className="font-display text-5xl font-bold uppercase leading-[0.92] tracking-[-0.01em] sm:text-7xl">
            Une fiche,
            <br />
            mille formes.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-foreground/80">
            Chaque produit Decathlon reçoit sa propre fiche : un ticket express
            pour une paire de chaussettes, un dossier d’atelier complet pour un
            vélo gravel. Ouvrez-en une, puis changez de profil visiteur.
          </p>
        </header>
        <ProductsList />
      </main>
    </>
  );
};

export default LandingRoute;
