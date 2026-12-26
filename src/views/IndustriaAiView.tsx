import React from 'react';
import { IndustriaAiDrawer } from '../components/IndustriaAiDrawer';
import { UserProfile, Opportunity } from '../types';

interface IndustriaAiViewProps {
  userProfile: UserProfile | null;
  onSelectOpportunity?: (opp: Opportunity) => void;
}

export const IndustriaAiView: React.FC<IndustriaAiViewProps> = ({
  userProfile,
  onSelectOpportunity,
}) => {
  return (
    <div className="h-[calc(100vh-140px)] min-h-[600px] pb-6">
      <IndustriaAiDrawer
        isOpen={true}
        onClose={() => {}}
        userProfile={userProfile}
        onSelectOpportunity={onSelectOpportunity}
        isFloating={false}
      />
    </div>
  );
};
