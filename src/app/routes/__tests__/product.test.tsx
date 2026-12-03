import { renderApp, screen } from '@/testing/test-utils';

import ProductRoute from '../product';

test('renders the socks with the grab-and-go layout', async () => {
  await renderApp(<ProductRoute />, {
    path: '/products/:productId',
    url: '/products/300219',
  });

  expect(
    await screen.findByRole('heading', { name: /chaussettes/i }),
  ).toBeInTheDocument();
  expect(screen.getByText('Combien de paires ?')).toBeInTheDocument();
  expect(screen.queryByText('Avant de partir')).not.toBeInTheDocument();
});

test('renders the bike with the expedition layout', async () => {
  await renderApp(<ProductRoute />, {
    path: '/products/:productId',
    url: '/products/342976',
  });

  expect(
    await screen.findByRole('heading', { name: /vélo gravel/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Avant de partir' }),
  ).toBeInTheDocument();
  expect(screen.getByText(/110 Kg/)).toBeInTheDocument();
});
