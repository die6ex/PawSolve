import {
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  type ShouldRevalidateFunction,
} from '@remix-run/react';
import {
  type LoaderFunctionArgs,
  type SerializeFrom,
} from '@shopify/remix-oxygen';
import {
  useNonce,
  Analytics,
  getShopAnalytics,
} from '@shopify/hydrogen';
import {Layout} from '~/components/Layout';
import appStyles from '~/styles/app.css?url';

export const shouldRevalidate: ShouldRevalidateFunction = ({
  formMethod,
  currentUrl,
  nextUrl,
}) => {
  if (formMethod && formMethod !== 'GET') return true;
  if (currentUrl.toString() === nextUrl.toString()) return true;
  return false;
};

export function links() {
  return [
    {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com',
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossOrigin: 'anonymous' as const,
    },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
    },
    {rel: 'stylesheet', href: appStyles},
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: 'https://pawsolve.co/cdn/shop/files/Screenshot_2026-02-20_115825.png?width=32',
    },
  ];
}

export const handle = {
  seo: {
    title: 'PawSolve — Dog Enrichment Toys for Busy Dog Parents | Free US Shipping',
    description:
      'PawSolve snuffle mats and puzzle toys keep your dog mentally stimulated while you\'re at work. Vet-approved enrichment. 30-day guarantee. Free US shipping.',
  },
};

export async function loader({context}: LoaderFunctionArgs) {
  const {storefront, cart, env} = context;
  const publicStoreDomain = env.PUBLIC_STORE_DOMAIN;

  let layoutData = null;
  try {
    layoutData = await storefront.query(LAYOUT_QUERY);
  } catch (error) {
    console.error('Failed to fetch layout data:', error);
    layoutData = {
      shop: {
        id: 'gid://shopify/Shop/1',
        name: 'PawSolve',
        description: 'Dog Enrichment Toys for Busy Dog Parents',
        primaryDomain: {url: `https://${publicStoreDomain}`},
        brand: {logo: {image: {url: ''}}},
      },
    };
  }

  let cartPromise = null;
  try {
    cartPromise = cart.get();
  } catch (error) {
    console.error('Failed to fetch cart:', error);
  }

  let shopAnalytics = null;
  try {
    shopAnalytics = getShopAnalytics({
      storefront,
      publicStorefrontId: env.PUBLIC_STOREFRONT_ID,
    });
  } catch (error) {
    console.error('Failed to get shop analytics:', error);
    shopAnalytics = {
      shopId: 'gid://shopify/Shop/1',
      acceptedLanguage: 'EN',
      currency: 'USD',
      hydrogenSubchannelId: '0',
    };
  }

  return {
    layout: layoutData,
    cart: cartPromise,
    publicStoreDomain,
    shop: shopAnalytics as any,
    consent: {
      checkoutDomain: env.PUBLIC_STORE_DOMAIN,
      storefrontAccessToken: env.PUBLIC_STOREFRONT_API_TOKEN,
    },
  };
}

export default function App() {
  const nonce = useNonce();
  const data = useLoaderData<typeof loader>();

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F5A623" />
        <Meta />
        <Links />
      </head>
      <body>
        <Analytics.Provider
          cart={data.cart as any}
          shop={data.shop}
          consent={data.consent}
        >
          <Layout />
        </Analytics.Provider>
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export function ErrorBoundary() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <div className="error-page">
          <h1>Something went wrong</h1>
          <p>Please try refreshing the page or come back later.</p>
          <a href="/">Return Home</a>
        </div>
        <Scripts />
      </body>
    </html>
  );
}

const LAYOUT_QUERY = `#graphql
  query layout {
    shop {
      id
      name
      description
      primaryDomain {
        url
      }
      brand {
        logo {
          image {
            url
          }
        }
      }
    }
  }
` as const;
