import { StudioShell } from "../shell";
import { CRMAutomationFlow } from "./automation";
import { CRMCapabilities } from "./capabilities";
import { CRMCustomComparison } from "./comparison";
import { CRMFinalCTA } from "./final-cta";
import { CRMDashboardDemo } from "./dashboard";
import { CRMFAQ } from "@/components/studio/crm/faq";
import { CRMHero } from "./hero";
import { CRMIndustrySelector } from "./industries";
import { CRMIntegrations } from "./integrations";
import { CRMIntroduction } from "./introduction";
import { CRMMarquee } from "./marquee";
import { CRMDevelopmentProcess } from "./process";
import { CRMTransformation } from "./transformation";

export default function CrmPage() {
  return (
    <StudioShell className="crm-page" sharePath="/crm">
      <CRMHero />
      <CRMMarquee />
      <CRMIntroduction />
      <CRMDashboardDemo />
      <CRMTransformation />
      <CRMCapabilities />
      <CRMAutomationFlow />
      <CRMIndustrySelector />
      <CRMIntegrations />
      <CRMCustomComparison />
      <CRMDevelopmentProcess />
      <CRMFAQ />
      <CRMFinalCTA />
    </StudioShell>
  );
}
