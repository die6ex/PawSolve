export const PRODUCT_CARD_FRAGMENT = `#graphql
  fragment ProductCard on Product {
    id
    title
    handle
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    images(first: 2) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
    variants(first: 1) {
      nodes {
        id
        availableForSale
        price {
          amount
          currencyCode
        }
        compareAtPrice {
          amount
          currencyCode
        }
      }
    }
    collections(first: 3) {
      nodes {
        handle
        title
      }
    }
  }
` as const;

export const PRODUCT_FRAGMENT = `#graphql
  fragment ProductDetails on Product {
    id
    title
    handle
    descriptionHtml
    description
    vendor
    productType
    tags
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    images(first: 10) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
    seo {
      title
      description
    }
    variants(first: 25) {
      nodes {
        id
        title
        availableForSale
        price {
          amount
          currencyCode
        }
        compareAtPrice {
          amount
          currencyCode
        }
        selectedOptions {
          name
          value
        }
        image {
          id
          url
          altText
          width
          height
        }
      }
    }
    collections(first: 3) {
      nodes {
        handle
        title
      }
    }
  }
` as const;

export const COLLECTION_FRAGMENT = `#graphql
  fragment CollectionDetails on Collection {
    id
    title
    handle
    description
    image {
      id
      url
      altText
      width
      height
    }
    seo {
      title
      description
    }
  }
` as const;
