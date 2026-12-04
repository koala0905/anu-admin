# Plan: Fix invalid HTML nesting in breadcrumb

## Issue
In `src/components/site-header.tsx:50-68`, for each segment after the first, `BreadcrumbSeparator` is placed inside `BreadcrumbItem` (line 51). Both components render `<li>` elements, so we get `<li> <li>...</li> </li>` which is invalid HTML - `<li>` cannot contain another `<li>`.

## Fix
Move the separator to be a sibling of `BreadcrumbItem` (direct child of `BreadcrumbList`), not a child of `BreadcrumbItem`. 

Current structure:
```tsx
<BreadcrumbList>
  <BreadcrumbItem>...</BreadcrumbItem>
  {segments.map((segment, index) => (
    <BreadcrumbItem key={segment}>
      <BreadcrumbSeparator />
      ...
    </BreadcrumbItem>
  ))}
</BreadcrumbList>
```

Correct structure:
```tsx
<BreadcrumbList>
  <BreadcrumbItem>...</BreadcrumbItem>
  {segments.map((segment, index) => (
    <React.Fragment key={segment}>
      <BreadcrumbSeparator />
      <BreadcrumbItem>...</BreadcrumbItem>
    </React.Fragment>
  ))}
</BreadcrumbList>
```

Need to import React.Fragment or use shorthand `<>...</>`. The file already imports `ReactNode` from "react", and uses JSX - we need to add React import or just use fragment syntax which works in Next.js/React. Actually in the current setup with Next.js and React 19, fragment shorthand works if React is in scope or with the new JSX transform. But better to be explicit.

Also need to add `import * as React from "react"` or use `Fragment`. Let us check - looking at other files, some use "use client" and import React patterns; the site-header.tsx doesn't import React currently, only specific imports. We need to add it.

## Files to modify
1. `src/components/site-header.tsx` - restructure breadcrumb rendering and add React import if needed

## Changes
```tsx
"use client"

import * as React from "react"  // add
import type { ReactNode } from "react"
...
{segments.map((segment, index) => (
  <React.Fragment key={segment}>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      {index === segments.length - 1 ? (
        <BreadcrumbPage>{routeLabels[segment] ?? segment}</BreadcrumbPage>
      ) : (
        <BreadcrumbLink render={<Link href={`/${segments.slice(0, index + 1).join("/")}`} />}>
          {routeLabels[segment] ?? segment}
        </BreadcrumbLink>
      )}
    </BreadcrumbItem>
  </React.Fragment>
))}
```
