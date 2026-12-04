import { InboxIcon } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"

export function PagePlaceholder({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Card className="border border-dashed bg-transparent ring-0">
        <CardContent className="flex flex-col items-center justify-center gap-3 py-16 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <InboxIcon className="size-6" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">Nothing here yet</p>
            <p className="text-sm text-muted-foreground">
              This section is ready for your content.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
