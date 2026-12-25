import Link from "next/link"
import { Fragment } from "react"

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export interface BreadcrumbItemType {
  label: string
  href?: string // শেষ আইটেমটির (current page) href লাগবে না
}

interface DynamicBreadcrumbProps {
  items: BreadcrumbItemType[]
}

export function DynamicBreadcrumb({ items }: DynamicBreadcrumbProps) {
  if (!items || items.length === 0) return null

  // যদি ৩টির বেশি আইটেম থাকে, তবে মাঝখানেরগুলো ড্রপডাউনে দেখাবে
  const hasManyItems = items.length > 3
  const firstItem = items[0]
  const middleItems = hasManyItems ? items.slice(1, -2) : []
  const lastItems = hasManyItems ? items.slice(-2) : items.slice(1)

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {/* প্রথম আইটেম (যেমন: Home) */}
        <BreadcrumbItem>
          {firstItem.href && items.length > 1 ? (
            <BreadcrumbLink asChild>
              <Link href={firstItem.href}>{firstItem.label}</Link>
            </BreadcrumbLink>
          ) : (
            <BreadcrumbPage>{firstItem.label}</BreadcrumbPage>
          )}
        </BreadcrumbItem>

        {/* মাঝখানের আইটেমগুলো ড্রপডাউনে (যদি ৩টির বেশি হয়) */}
        {hasManyItems && middleItems.length > 0 && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon-sm" variant="ghost">
                    <BreadcrumbEllipsis />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuGroup>
                    {middleItems.map((item, idx) => (
                      <DropdownMenuItem key={idx} asChild>
                        {item.href ? (
                          <Link href={item.href}>{item.label}</Link>
                        ) : (
                          <span>{item.label}</span>
                        )}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
          </>
        )}

        {/* বাকি শেষের আইটেমগুলো */}
        {lastItems.map((item, idx) => {
          const isLast = idx === lastItems.length - 1
          return (
            <Fragment key={idx}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast || !item.href ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={item.href}>{item.label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}