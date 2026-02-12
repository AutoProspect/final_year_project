import DashboardHeader from "@/components/DashboardHeader";
import ProspectingSection from "@/components/ProspectingSection";
import OutreachPreview from "@/components/OutreachPreview";
import FollowUpSection from "@/components/FollowUpSection";
import PipelineFlow from "@/components/PipelineFlow";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        <ProspectingSection />
        <OutreachPreview />
        <FollowUpSection />
        <PipelineFlow />
      </main>
    </div>
  );
};

export default Index;
