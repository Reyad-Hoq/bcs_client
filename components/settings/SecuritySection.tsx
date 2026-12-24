"use client"

import * as React from "react"
import { KeyRound, Laptop, Loader2, LogOut, ShieldCheck, Smartphone, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { api } from "@/lib/api"
import { authClient } from "@/lib/auth-client"
import { ConfirmDialog, SettingRow, SettingsSection } from "./settings-ui"

type SessionRow = { token: string; userAgent?: string | null; ipAddress?: string | null; updatedAt: Date | string }

function describeDevice(ua?: string | null) {
  if (!ua) return { name: "Unknown device", mobile: false }
  const browser = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "Browser"
  const os = /Windows/.test(ua) ? "Windows" : /Android/.test(ua) ? "Android" : /iPhone|iPad/.test(ua) ? "iOS" : /Mac OS X/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Unknown OS"
  return { name: `${browser} on ${os}`, mobile: os === "Android" || os === "iOS" }
}

/* ---------------------------------------------------------------- Password */

function PasswordForm() {
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState("")
  const [done, setDone] = React.useState(false)
  const [signOutOthers, setSignOutOthers] = React.useState(true)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    const currentPassword = String(d.get("currentPassword") || "")
    const newPassword = String(d.get("newPassword") || "")
    const confirm = String(d.get("confirmPassword") || "")

    setDone(false)
    if (newPassword.length < 8) return setError("New password must be at least 8 characters.")
    if (newPassword !== confirm) return setError("The two new passwords don't match.")

    setBusy(true)
    setError("")
    const { error } = await authClient.changePassword({ currentPassword, newPassword, revokeOtherSessions: signOutOthers })
    setBusy(false)
    if (error) return setError(error.message ?? "Couldn't change the password.")
    form.reset()
    setDone(true)
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor="currentPassword">Current password</Label>
        <Input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" required />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="newPassword">New password</Label>
        <Input id="newPassword" name="newPassword" type="password" autoComplete="new-password" aria-describedby="pw-hint" required />
        <p id="pw-hint" className="text-xs text-muted-foreground">
          At least 8 characters.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="confirmPassword">Confirm new password</Label>
        <Input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" required />
      </div>

      <div className="flex items-center gap-3 sm:col-span-2">
        <Switch id="signout-others" checked={signOutOthers} onCheckedChange={setSignOutOthers} aria-labelledby="signout-others-label" />
        <Label id="signout-others-label" htmlFor="signout-others" className="text-sm font-normal">
          Sign out my other devices after changing
        </Label>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-500 sm:col-span-2">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="text-sm text-emerald-500 sm:col-span-2">
          Password updated.
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={busy}>
          {busy ? <Loader2 className="animate-spin" /> : <KeyRound />}
          Change password
        </Button>
      </div>
    </form>
  )
}

/* ---------------------------------------------------------------- Main section */

export function SecuritySection() {
  const { data: current } = authClient.useSession()
  const [providers, setProviders] = React.useState<string[] | null>(null)
  const [sessions, setSessions] = React.useState<SessionRow[] | null>(null)
  const [sessionsError, setSessionsError] = React.useState("")
  const [signingOut, setSigningOut] = React.useState(false)
  const [resetOpen, setResetOpen] = React.useState(false)
  const [deleteOpen, setDeleteOpen] = React.useState(false)
  const [deletePassword, setDeletePassword] = React.useState("")

  const loadSessions = React.useCallback(async () => {
    const { data, error } = await authClient.listSessions()
    if (error) return setSessionsError(error.message ?? "Couldn't load your devices.")
    setSessionsError("")
    setSessions(data as SessionRow[])
  }, [])

  React.useEffect(() => {
    loadSessions()
    authClient.listAccounts().then(({ data }) => setProviders((data ?? []).map((a) => a.providerId)))
  }, [loadSessions])

  const hasPassword = providers?.includes("credential") ?? true // assume yes until loaded
  const oauthOnly = providers !== null && !hasPassword
  const currentToken = current?.session.token
  const others = (sessions ?? []).filter((s) => s.token !== currentToken)

  async function signOutOthers() {
    setSigningOut(true)
    const { error } = await authClient.revokeOtherSessions()
    setSigningOut(false)
    if (error) return setSessionsError(error.message ?? "Couldn't sign out the other devices.")
    await loadSessions()
  }

  return (
    <div className="flex flex-col gap-6">
      <SettingsSection id="security" title="Security" description="Your password and the devices signed in to your account." icon={ShieldCheck}>
        {/* Password, or a note when the account only uses Google/OAuth */}
        <div className="py-4 first:pt-0">
          <h3 className="mb-3 text-sm font-medium">Password</h3>
          {oauthOnly ? (
            <p className="rounded-lg border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
              You sign in with {providers!.join(", ")}, so there is no password to change here. Manage your password with that provider.
            </p>
          ) : (
            <PasswordForm />
          )}
        </div>

        {/* Active sessions */}
        <div className="py-4 last:pb-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-medium">Active sessions</h3>
            <Button variant="outline" size="sm" disabled={signingOut || others.length === 0} onClick={signOutOthers}>
              {signingOut ? <Loader2 className="animate-spin" /> : <LogOut />}
              Sign out other devices
            </Button>
          </div>

          {sessionsError && (
            <p role="alert" className="mb-2 text-sm text-red-500">
              {sessionsError}
            </p>
          )}
          {sessions === null && !sessionsError && <p className="text-sm text-muted-foreground">Loading devices…</p>}

          <ul className="flex flex-col gap-2">
            {(sessions ?? []).map((s) => {
              const dev = describeDevice(s.userAgent)
              const Icon = dev.mobile ? Smartphone : Laptop
              const isThis = s.token === currentToken
              return (
                <li key={s.token} className="flex items-center gap-3 rounded-lg border px-3 py-2.5">
                  <Icon className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {dev.name}
                      {isThis && <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-500">This device</span>}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {s.ipAddress ? `${s.ipAddress} · ` : ""}Last active {new Date(s.updatedAt).toLocaleString()}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </SettingsSection>

      {/* Danger zone */}
      <SettingsSection id="danger" title="Danger zone" description="These actions can't be undone." icon={Trash2} danger>
        <SettingRow id="reset-history" label="Reset exam history" description="Deletes all your results and your mistakes notebook. Your account stays.">
          <Button id="reset-history" variant="outline" className="border-red-500/50 text-red-500 hover:bg-red-500/10" onClick={() => setResetOpen(true)}>
            Reset history
          </Button>
        </SettingRow>
        <SettingRow id="delete-account" label="Delete account" description="Permanently deletes your account and everything in it.">
          <Button id="delete-account" className="bg-red-600 text-white hover:bg-red-700" onClick={() => setDeleteOpen(true)}>
            Delete account
          </Button>
        </SettingRow>
      </SettingsSection>

      <ConfirmDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Reset exam history?"
        description="All your past results and your mistakes notebook will be deleted. This can't be undone."
        confirmLabel="Yes, reset"
        requireText="RESET"
        onConfirm={async () => {
          await api("/api/me/history", { method: "DELETE" })
        }}
      />

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={(o) => {
          setDeleteOpen(o)
          if (!o) setDeletePassword("")
        }}
        title="Delete your account?"
        description="Your profile, results and settings will be permanently deleted. This can't be undone."
        confirmLabel="Delete my account"
        requireText="DELETE"
        onConfirm={async () => {
          const { error } = await authClient.deleteUser(hasPassword ? { password: deletePassword } : {})
          if (error) throw new Error(error.message ?? "Couldn't delete the account.")
          window.location.href = "/"
        }}
      >
        {hasPassword && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="delete-password">Your password</Label>
            <Input id="delete-password" type="password" autoComplete="current-password" value={deletePassword} onChange={(e) => setDeletePassword(e.target.value)} />
          </div>
        )}
      </ConfirmDialog>
    </div>
  )
}