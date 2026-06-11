import { getUsers } from "@/actions/admin";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, Users } from "lucide-react";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Admin Panel | Users Management",
};

export default async function UsersManagementPage() {
  const result = await getUsers();

  if (!result.success || !result.data) {
    return (
      <div className="py-20 text-center text-zinc-500 font-light select-none">
        <ShieldAlert className="h-10 w-10 text-rose-500 mx-auto mb-4 animate-bounce" />
        <p>Failed to load users list. Access denied.</p>
      </div>
    );
  }

  const users = result.data;

  return (
    <div className="space-y-8 animate-fade-in select-none text-zinc-200">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white font-playfair">
          Users Management
        </h1>
        <p className="text-zinc-400 text-sm font-light mt-1">
          Review all registered profiles, plan subscription levels, and roles.
        </p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table className="text-zinc-300">
            <TableHeader className="border-zinc-800 bg-zinc-950">
              <TableRow className="border-zinc-800">
                <TableHead className="text-zinc-400 font-semibold">User Details</TableHead>
                <TableHead className="text-zinc-400 font-semibold">Role</TableHead>
                <TableHead className="text-zinc-400 font-semibold">Subscription Plan</TableHead>
                <TableHead className="text-zinc-400 font-semibold">Joined Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((profile) => (
                <TableRow key={profile.id} className="border-zinc-850 hover:bg-zinc-900/40">
                  <TableCell className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="h-9 w-9 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-xs text-white">
                        {profile.full_name ? profile.full_name[0].toUpperCase() : "U"}
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">{profile.full_name || "User"}</h4>
                        <p className="text-xs text-zinc-450 font-light">{profile.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="p-4">
                    <Badge variant="outline" className={profile.role === "admin" ? "border-rose-500 text-rose-400 bg-rose-950/20" : "border-zinc-700 text-zinc-400"}>
                      {profile.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="p-4">
                    <Badge className={profile.plan === "premium" ? "bg-amber-600 border-none font-semibold text-white" : "bg-zinc-700 border-none font-semibold text-white"}>
                      {profile.plan}
                    </Badge>
                  </TableCell>
                  <TableCell className="p-4 text-xs font-light text-zinc-450">
                    {formatDate(profile.created_at, "PP")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
