"use client";

import {
  IdentityCardFormBodySkeleton,
  IdentityCardHero,
  IdentityCardHeroSkeletonRow,
  IdentityCardRoot,
} from "@/shared/ui/identity-card/IdentityCard";

export default function ProfileEditFormSkeleton() {
  return (
    <IdentityCardRoot pulse>
      <IdentityCardHero variant="muted">
        <IdentityCardHeroSkeletonRow />
      </IdentityCardHero>
      <IdentityCardFormBodySkeleton />
    </IdentityCardRoot>
  );
}
