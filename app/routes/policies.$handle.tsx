import {type MetaFunction, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData} from '@remix-run/react';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    {title: `${data?.policy?.title || 'Policy'} | PawSolve`},
    {name: 'description', content: data?.policy?.body?.substring(0, 155) || ''},
  ];
};

export async function loader({params, context}: LoaderFunctionArgs) {
  const {storefront} = context;
  const handle = params.handle;

  if (!handle) {
    throw new Response('Policy not found', {status: 404});
  }

  const policyName = handle
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase())
    .replace(/ /g, '');

  let policy = null;
  try {
    const data = await storefront.query(POLICY_QUERY);
    const shop = data?.shop;
    if (shop) {
      const policyMap: Record<string, any> = {
        privacyPolicy: shop.privacyPolicy,
        termsOfService: shop.termsOfService,
        refundPolicy: shop.refundPolicy,
        shippingPolicy: shop.shippingPolicy,
      };

      const key = handle.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      policy = policyMap[key] || null;
    }
  } catch (error) {
    console.error('Failed to fetch policy:', error);
  }

  return {policy, handle};
}

export default function PolicyPage() {
  const {policy, handle} = useLoaderData<typeof loader>();

  const title = policy?.title || handle.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase());

  return (
    <div className="story-page">
      <div className="story-page__inner">
        <h1 className="story-page__title">{title}</h1>
        {policy?.body ? (
          <div dangerouslySetInnerHTML={{__html: policy.body}} />
        ) : (
          <p style={{color: '#666', textAlign: 'center'}}>
            Policy content coming soon. Please contact us at support@pawsolve.co for any questions.
          </p>
        )}
      </div>
    </div>
  );
}

const POLICY_QUERY = `#graphql
  query Policies {
    shop {
      privacyPolicy {
        title
        body
        handle
      }
      termsOfService {
        title
        body
        handle
      }
      refundPolicy {
        title
        body
        handle
      }
      shippingPolicy {
        title
        body
        handle
      }
    }
  }
` as const;
