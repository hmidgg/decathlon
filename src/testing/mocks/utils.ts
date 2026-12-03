import { delay } from 'msw';

export const networkDelay = () => {
  const delayTime =
    import.meta.env.MODE === 'test'
      ? 50
      : Math.floor(Math.random() * 400) + 200;
  return delay(delayTime);
};
