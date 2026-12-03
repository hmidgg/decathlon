import { QueryClient } from '@tanstack/react-query';
import { Link, LoaderFunctionArgs, useParams } from 'react-router';

import { TopBar } from '@/components/layouts/top-bar';
import { getProductQueryOptions } from '@/features/products/api/get-product';
import { ProductView } from '@/features/products/components/product-view';
import { StudioToggle } from '@/features/products/components/studio-toggle';

export const clientLoader =
  (queryClient: QueryClient) =>
  async ({ params }: LoaderFunctionArgs) => {
    const query = getProductQueryOptions(params.productId as string);
    return (
      queryClient.getQueryData(query.queryKey) ??
      (await queryClient.fetchQuery(query))
    );
  };

// Unknown product id or API failure: a page, not a crash.
export const ErrorBoundary = () => (
  <>
    <TopBar back />
    <main id="contenu" className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="font-display text-4xl font-bold uppercase">
        Fiche introuvable
      </h1>
      <p className="mt-3 text-foreground/80">
        Ce produit n’existe pas ou n’a pas pu être chargé.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex h-11 items-center rounded-md bg-primary px-5 font-bold text-primary-foreground"
      >
        Voir toutes les fiches
      </Link>
    </main>
  </>
);

const ProductRoute = () => {
  const params = useParams();
  const productId = params.productId as string;

  return (
    <>
      <TopBar back actions={<StudioToggle />} />
      <main id="contenu">
        {/* key: reset colour/size state when switching product */}
        <ProductView key={productId} productId={productId} />
      </main>
    </>
  );
};

export default ProductRoute;
