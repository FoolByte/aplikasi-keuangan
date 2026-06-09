"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { LogOut, Mail, User, Calendar, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import type { UserProfile } from "@/types"

export default function ProfilePage() {
  const router = useRouter()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    fetch("/api/auth/me")
      .then(async (res) => {
        if (!res.ok) throw new Error("unauthenticated")
        const data = await res.json()
        setProfile(data)
      })
      .catch(() => {
        router.push("/login")
      })
      .finally(() => setLoading(false))
  }, [router])

  const handleLogout = async () => {
    setLoggingOut(true)
    const form = document.createElement("form")
    form.method = "post"
    form.action = "/api/auth/logout"
    document.body.appendChild(form)
    form.submit()
  }

  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?"

  const joinDate = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("id-ID", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : ""

  if (loading) {
    return (
      <div className="mx-auto max-w-lg space-y-6">
        <Card>
          <CardHeader className="items-center pb-2">
            <Skeleton className="h-20 w-20 rounded-full" />
            <Skeleton className="mt-3 h-6 w-40" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      {/* Profile Card */}
      <Card>
        <CardHeader className="items-center pb-2">
          <Avatar className="h-20 w-20 text-2xl">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <CardTitle className="mt-2 text-xl">{profile?.name ?? "Pengguna"}</CardTitle>
          <p className="text-sm text-muted-foreground">Akun terdaftar</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-4 py-3">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm font-medium">{profile?.email}</p>
            </div>
          </div>

          <Separator />

          {joinDate && (
            <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-4 py-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Bergabung sejak</p>
                <p className="text-sm font-medium">{joinDate}</p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-4 py-3">
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">User ID</p>
              <p className="font-mono text-xs text-muted-foreground">
                {profile?.id?.slice(0, 12)}...
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logout */}
      <Card>
        <CardContent className="p-4">
          <Button
            variant="destructive"
            className="w-full gap-2"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <LogOut className="h-4 w-4" />
            {loggingOut ? "Keluar..." : "Keluar / Logout"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
