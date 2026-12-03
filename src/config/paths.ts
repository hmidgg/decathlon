export const paths = {
  home: {
    path: '/',
    getHref: () => '/',
  },

  product: {
    path: '/products/:productId',
    getHref: (id: string) => `/products/${id}`,
  },
} as const;
