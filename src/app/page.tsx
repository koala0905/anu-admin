import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

const stats = ["Total users", "Orders", "Revenue"]

export default function DashboardPage() {
  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back. Here is an overview of your workspace.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat}>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="border border-dashed bg-transparent ring-0">
        <CardContent className="flex min-h-[320px] flex-col items-center justify-center gap-2 text-center">
          <p className="text-sm font-medium">Dashboard widgets</p>
          <p className="text-sm text-muted-foreground">
            Add charts, tables, and metrics here.
          </p>
        </CardContent>
      </Card>
    </>
  )
}
