import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dashboardData } from '@/lib/data';
import { Check, DollarSign, List, PlusCircle, Users, X } from 'lucide-react';
import Link from 'next/link';
import EarningsChart from '@/components/dashboard/EarningsChart';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const { myListings, bookingRequests, earnings } = dashboardData;
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 font-headline text-4xl font-bold">Host Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">${earnings.total.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">+20.1% from last month</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
                <List className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{myListings.length}</div>
                <p className="text-xs text-muted-foreground">Manage your spaces</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Booking Requests</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{bookingRequests.length}</div>
                <p className="text-xs text-muted-foreground">Action required</p>
            </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="listings" className="w-full">
        <TabsList>
          <TabsTrigger value="listings">My Listings</TabsTrigger>
          <TabsTrigger value="bookings">Booking Requests</TabsTrigger>
          <TabsTrigger value="earnings">Earnings</TabsTrigger>
        </TabsList>
        <TabsContent value="listings" className="mt-4">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
                <CardTitle>Your Spaces</CardTitle>
                <Button asChild variant="accent">
                    <Link href="/list-a-space"><PlusCircle className="mr-2 h-4 w-4"/> List a New Space</Link>
                </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Listing</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Price (sqm/month)</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {myListings.map((listing) => (
                    <TableRow key={listing.id}>
                      <TableCell className="font-medium">{listing.title}</TableCell>
                      <TableCell><Badge variant="outline">Active</Badge></TableCell>
                      <TableCell>${listing.price}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild><Link href={`/listings/${listing.id}`}>View</Link></Button>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="bookings" className="mt-4">
            <Card>
                <CardHeader><CardTitle>Pending Requests</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                {bookingRequests.map((req) => (
                    <div key={req.id} className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <p className="font-semibold">{req.renterName}</p>
                            <p className="text-sm text-muted-foreground">wants to book <Link href="#" className="underline font-medium text-primary">{req.listingTitle}</Link></p>
                            <p className="text-sm text-muted-foreground">{req.dates}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="icon"><X className="h-4 w-4"/></Button>
                            <Button variant="accent" size="icon"><Check className="h-4 w-4"/></Button>
                        </div>
                    </div>
                ))}
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="earnings" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Earnings Over Time</CardTitle>
            </CardHeader>
            <CardContent className="h-96">
                <EarningsChart data={earnings.monthlyData} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
