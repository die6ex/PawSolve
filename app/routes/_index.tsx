import type {MetaFunction} from '@remix-run/react';
import {HeroSection} from '~/components/HeroSection';
import {TrustBar} from '~/components/TrustBar';
import {CollectionsGrid} from '~/components/CollectionsGrid';
import {FeaturedProducts} from '~/components/FeaturedProducts';
import {ProblemSection} from '~/components/ProblemSection';
import {HowItWorks} from '~/components/HowItWorks';
import {ReviewsSection} from '~/components/ReviewsSection';
import {BrandPhilosophy} from '~/components/BrandPhilosophy';
import {EmailCapture} from '~/components/EmailCapture';

export const meta: MetaFunction = () => {
  return [
    {title: 'PawSolve — Science-Backed Dog Enrichment Toys'},
    {
      name: 'description',
      content:
        'Vet-approved snuffle mats & puzzle toys that reduce anxiety and boredom. Rated 4.9/5 by 2,847+ happy pet parents. Free shipping over $50.',
    },
  ];
};

export default function Homepage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <CollectionsGrid />
      <FeaturedProducts />
      <ProblemSection />
      <HowItWorks />
      <ReviewsSection />
      <BrandPhilosophy />
      <EmailCapture />
    </>
  );
}
