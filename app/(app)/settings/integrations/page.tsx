import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Integrations" 
        description="Manage third-party integrations"
      />
      <ComingSoon 
        title="Integration Management" 
        description="Configure connections with third-party services. Manage API keys, webhooks, and integration settings."
        features={[
          "Payment gateway integration",
          "SMS provider setup",
          "Map service configuration",
          "API key management",
          "Webhook configuration",
        ]}
      />
    </div>
  )
}
