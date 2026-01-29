import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function TodaysOrdersPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Today's Orders" 
        description="View all orders created today"
      />
      <ComingSoon 
        title="Today's Orders Overview" 
        description="Quick view of all orders created today with real-time updates. Monitor daily performance and delivery progress."
        features={[
          "Real-time order feed",
          "Status breakdown for today",
          "Hourly order statistics",
          "Quick actions for recent orders",
          "Daily performance metrics",
        ]}
      />
    </div>
  )
}
