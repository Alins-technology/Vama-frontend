import { lazy, Suspense } from "react";
import Seo from "../components/Seo";
import HomeHero from "../components/sections/HomeHero";

// Everything below the hero loads as a separate chunk so the first paint
// doesn't wait on it.
const HomeBelowFold = lazy(() => import("../components/sections/HomeBelowFold"));

export default function Home() {
  return (
    <>
      <Seo
        title="VAMA Clinics | Skin & Hair Clinic in Delhi NCR, Lucknow"
        titleOverride="VAMA Clinics | Skin & Hair Clinic in Delhi NCR, Lucknow"
        description="VAMA Clinics: dermatologists and skin specialists for acne, pigmentation, hair fall, hair transplant and laser hair removal in Noida, Delhi, Lucknow and more."
        keywords="dermatologist in Noida, skin specialist in Lucknow, skin clinic in Kanpur, skin specialist in Agra, hair transplant clinic Noida, skin clinic Indirapuram, best dermatologist Ghaziabad, hair fall treatment, acne scar treatment, weight loss clinic, allergy treatment clinic, VAMA Advanced Hair & Skin Clinic"
      />
      <HomeHero />
      <Suspense fallback={<div className="min-h-screen" aria-hidden />}>
        <HomeBelowFold />
      </Suspense>
    </>
  );
}
