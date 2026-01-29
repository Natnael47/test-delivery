import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function FeedbackPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Customer Feedback" 
        description="View and analyze customer feedback"
      />
      <ComingSoon 
        title="Feedback Management" 
        description="Collect and analyze customer feedback. Use insights to improve service quality and customer satisfaction."
        features={[
          "Feedback collection",
          "Rating analysis",
          "Sentiment tracking",
          "Response management",
          "Improvement insights",
        ]}
      />
    </div>
  )
}
