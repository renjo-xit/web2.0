"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Shield, ShieldOff, Mail, Ban } from "lucide-react"

interface User {
  id: string
  email: string
  full_name?: string
  is_admin: boolean
  email_notifications: boolean
  created_at: string
}

interface AdminUserTableProps {
  users: User[]
}

export default function AdminUserTable({ users }: AdminUserTableProps) {
  return (
    <Card className="bg-card/50 backdrop-blur-sm neon-border">
      <CardHeader>
        <CardTitle className="neon-text">User Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Notifications</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{user.full_name || "Unknown User"}</p>
                      <p className="text-sm text-muted-foreground">ID: {user.id.slice(0, 8)}...</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-foreground">{user.email}</span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={user.is_admin ? "default" : "secondary"}
                      className={user.is_admin ? "bg-primary text-primary-foreground neon-glow" : ""}
                    >
                      {user.is_admin ? "Admin" : "User"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={user.email_notifications ? "default" : "secondary"}
                      className={user.email_notifications ? "bg-accent text-accent-foreground" : ""}
                    >
                      {user.email_notifications ? "Enabled" : "Disabled"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {new Date(user.created_at).toLocaleDateString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="neon-border bg-transparent"
                        title={user.is_admin ? "Remove Admin" : "Make Admin"}
                      >
                        {user.is_admin ? <ShieldOff className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
                      </Button>
                      <Button size="sm" variant="outline" className="neon-border bg-transparent" title="Send Email">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="destructive" title="Ban User">
                        <Ban className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
