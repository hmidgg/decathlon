import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

import { Spinner } from '@/components/ui/spinner';
import { paths } from '@/config/paths';

import { useProducts } from '../api/get-products';

import { formatPrice } from './product-bits';

// The rack of job cards: each product's card waiting to be opened.
export const ProductsList = () => {
  const productsQuery = useProducts();

  if (productsQuery.isLoading) {
    return (
      <div className="flex h-48 items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const products = productsQuery.data?.data ?? [];

  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {products.map((p) => (
        <li key={p.id}>
          <Link
            to={paths.product.getHref(p.id)}
            viewTransition
            className="group block overflow-hidden rounded-lg border bg-card shadow-[0_1px_2px_rgb(16_24_40/0.05),0_8px_24px_-12px_rgb(30_40_110/0.18)] transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgb(16_24_40/0.06),0_16px_32px_-12px_rgb(30_40_110/0.28)]"
          >
            <p className="flex items-baseline justify-between bg-primary px-4 py-2 font-display text-sm font-bold uppercase tracking-widest text-primary-foreground">
              <span translate="no">{p.brand}</span>
              <span className="tabular font-normal opacity-80">
                N°&nbsp;{p.id}
              </span>
            </p>
            {p.image && (
              <div className="bg-[#eef0f8] p-6">
                <img
                  src={p.image}
                  alt=""
                  width={480}
                  height={360}
                  className="aspect-[4/3] w-full object-contain mix-blend-multiply"
                />
              </div>
            )}
            <div className="flex items-end justify-between gap-4 border-t p-4">
              <div className="min-w-0">
                <p className="font-display text-xl font-bold uppercase leading-tight">
                  {p.label}
                </p>
                <p className="tabular mt-1 text-sm text-muted-foreground">
                  dès {formatPrice(p.price, 'EUR')}
                </p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-md bg-accent text-primary transition-[background-color,color] duration-150 group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowRight className="size-5" aria-hidden />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
};
