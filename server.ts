import {storefrontRedirect, createCartHandler} from '@shopify/hydrogen';
import {createStorefrontClient} from '@shopify/hydrogen';
import {AppSession} from '~/lib/session.server';
// @ts-expect-error Virtual module provided by Vite/Remix at build time
import * as remixBuild from 'virtual:remix/server-build';
import {
  createRequestHandler,
  getStorefrontHeaders,
} from '@shopify/remix-oxygen';

export default {
  async fetch(
    request: Request,
    env: Env,
    executionContext: ExecutionContext,
  ): Promise<Response> {
    try {
      const waitUntil = executionContext.waitUntil.bind(executionContext);
      const [cache, session] = await Promise.all([
        caches.open('hydrogen'),
        AppSession.init(request, [env.SESSION_SECRET]),
      ]);

      const {storefront} = createStorefrontClient({
        cache,
        waitUntil,
        i18n: {language: 'EN', country: 'US'},
        publicStorefrontToken: env.PUBLIC_STOREFRONT_API_TOKEN,
        privateStorefrontToken: env.PRIVATE_STOREFRONT_API_TOKEN,
        storeDomain: env.PUBLIC_STORE_DOMAIN,
        storefrontId: env.PUBLIC_STOREFRONT_ID,
        storefrontHeaders: getStorefrontHeaders(request),
      });

      const cart = createCartHandler({
        storefront,
        getCartId: () => {
          const url = new URL(request.url);
          const cartId = url.searchParams.get('cartId') || session.get('cartId');
          return cartId;
        },
        setCartId: (cartId: string) => {
          session.set('cartId', cartId);
          return new Headers();
        },
      });

      const handleRequest = createRequestHandler({
        build: remixBuild,
        mode: process.env.NODE_ENV,
        getLoadContext: () => ({
          session,
          storefront,
          cart,
          env,
          waitUntil,
        }),
      });

      const response = await handleRequest(request);

      if (session.isPending) {
        response.headers.append('Set-Cookie', await session.commit());
      }

      if (response.status === 404) {
        const redirectResponse = await storefrontRedirect({
          request,
          response,
          storefront,
        });
        return redirectResponse;
      }

      return response;
    } catch (error) {
      console.error(error);
      return new Response('An unexpected error occurred', {status: 500});
    }
  },
};
