/// <reference types="vite/client" />
/// <reference types="@shopify/remix-oxygen" />
/// <reference types="@shopify/oxygen-workers-types" />

declare module 'virtual:remix/server-build' {
  import type {ServerBuild} from '@remix-run/server-runtime';
  const serverBuild: ServerBuild;
  export default serverBuild;
  export * from '@remix-run/server-runtime';
}

import type {Storefront, HydrogenCart} from '@shopify/hydrogen';
import type {AppSession} from '~/lib/session.server';

declare global {
  interface Env {
    SESSION_SECRET: string;
    PUBLIC_STOREFRONT_API_TOKEN: string;
    PRIVATE_STOREFRONT_API_TOKEN: string;
    PUBLIC_STORE_DOMAIN: string;
    PUBLIC_STOREFRONT_ID: string;
  }
}

declare module '@shopify/remix-oxygen' {
  interface AppLoadContext {
    session: AppSession;
    storefront: Storefront;
    cart: HydrogenCart;
    env: Env;
    waitUntil: ExecutionContext['waitUntil'];
  }
}
