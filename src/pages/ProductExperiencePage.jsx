import React from 'react';
import HardwareBlueprint from '../components/HardwareBlueprint';
import VendorSwapWalkthrough from '../components/VendorSwapWalkthrough';
import StallComparisonCard from '../components/StallComparisonCard';

export default function ProductExperiencePage() {
  return (
    <div className="space-y-6 page-transition">
      <HardwareBlueprint />
      <VendorSwapWalkthrough />
      <StallComparisonCard />
    </div>
  );
}
