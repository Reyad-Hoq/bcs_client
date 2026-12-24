"use client"

import * as React from "react"
import { Check, Loader2, TriangleAlert } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import type { SaveState } from "@/hooks/use-settings"

/* ---------------------------------------------------------------- SettingsSection */

export function SettingsSection({
  id,
  title,
  description,
  icon: Icon,
  danger,
  className,
  children,
}: {
  id: string
  title: string
  description?: string
  icon?: LucideIcon
  danger?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={className}>
      <Card className={cn(danger && "border-red-500/40")}>
        <CardHeader>
          <CardTitle id={`${id}-title`} className={cn("flex items-center gap-2", danger && "text-red-500")}>
            {Icon && <Icon className="size-5" aria-hidden="true" />}
            {title}
          </CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent className="divide-y">{children}</CardContent>
      </Card>
    </section>
  )
}

/* ---------------------------------------------------------------- SettingRow */

/**
 * One label + description on the left, the control on the right.
 * Give the control `id={id}`, `aria-labelledby={`${id}-label`}` and
 * `aria-describedby={`${id}-desc`}` so screen readers announce all three.
 */
export function SettingRow({
  id,
  label,
  description,
  stacked,
  children,
}: {
  id: string
  label: string
  description?: string
  stacked?: boolean // put the control under the text (forms, wide controls)
  children: React.ReactNode
}) {
  return (
    <div className={cn("flex gap-4 py-4 first:pt-0 last:pb-0", stacked ? "flex-col" : "items-center justify-between")}>
      <div className="min-w-0 space-y-0.5">
        <Label id={`${id}-label`} htmlFor={id} className="text-sm font-medium">
          {label}
        </Label>
        {description && (
          <p id={`${id}-desc`} className="text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      <div className={cn("shrink-0", stacked && "w-full")}>{children}</div>
    </div>
  )
}

/* ---------------------------------------------------------------- Segmented control */

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  labelledBy,
  disabled,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string; icon?: LucideIcon }[]
  labelledBy: string
  disabled?: boolean
}) {
  return (
    <div role="group" aria-labelledby={labelledBy} className="inline-flex rounded-lg border p-0.5">
      {options.map(({ value: v, label, icon: Icon }) => (
        <button
          key={v}
          type="button"
          disabled={disabled}
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={cn(
            "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50",
            value === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {Icon && <Icon className="size-4" aria-hidden="true" />}
          {label}
        </button>
      ))}
    </div>
  )
}

/* ---------------------------------------------------------------- Saved feedback */

export function SaveIndicator({ state, error, onRetry }: { state: SaveState; error?: string; onRetry?: () => void }) {
  return (
    <p role="status" aria-live="polite" className="flex min-h-5 items-center gap-1.5 text-sm text-muted-foreground">
      {state === "saving" && (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Saving…
        </>
      )}
      {state === "saved" && (
        <span className="flex items-center gap-1.5 text-emerald-500">
          <Check className="size-4" aria-hidden="true" /> Saved
        </span>
      )}
      {state === "error" && (
        <span className="flex items-center gap-1.5 text-red-500">
          <TriangleAlert className="size-4" aria-hidden="true" /> {error || "Couldn't save"}
          {onRetry && (
            <button type="button" onClick={onRetry} className="underline underline-offset-4">
              Reload
            </button>
          )}
        </span>
      )}
    </p>
  )
}

/* ---------------------------------------------------------------- Confirm dialog */

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  onConfirm,
  requireText,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => Promise<void>
  requireText?: string // user must type this exact word before the button works
  children?: React.ReactNode // extra fields, e.g. password
}) {
  const [typed, setTyped] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState("")

  // Start clean each time the dialog opens
  React.useEffect(() => {
    if (open) {
      setTyped("")
      setError("")
      setBusy(false)
    }
  }, [open])

  async function run() {
    setBusy(true)
    setError("")
    try {
      await onConfirm()
      onOpenChange(false)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  const blocked = busy || (requireText !== undefined && typed !== requireText)

  return (
    <Dialog open={open} onOpenChange={(o) => !busy && onOpenChange(o)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          {children}
          {requireText !== undefined && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="confirm-text">
                Type <span className="font-mono font-semibold">{requireText}</span> to confirm
              </Label>
              <Input id="confirm-text" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" />
            </div>
          )}
          {error && (
            <p role="alert" className="text-sm text-red-500">
              {error}
            </p>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" disabled={busy} onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button className="bg-red-600 text-white hover:bg-red-700" disabled={blocked} onClick={run}>
            {busy && <Loader2 className="animate-spin" />}
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}