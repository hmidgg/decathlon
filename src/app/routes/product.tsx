import { QueryClient } from '@tanstack/react-query';
import { LoaderFunctionArgs, useParams } from 'react-router';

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
