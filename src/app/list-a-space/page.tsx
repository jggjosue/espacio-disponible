"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UploadCloud } from "lucide-react";

export default function ListASpacePage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            <header className="mb-8">
                <h1 className="font-headline text-4xl font-bold">List Your Space</h1>
                <p className="text-muted-foreground mt-2">Turn your empty space into extra income. Fill out the details below to get started.</p>
            </header>

            <form className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Space Details</CardTitle>
                        <CardDescription>Tell renters what your space is like.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Listing Title</Label>
                            <Input id="title" placeholder="e.g., Cozy Basement for Storage" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" placeholder="Describe the space, access, and any rules." />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="location">Location</Label>
                            <Input id="location" placeholder="e.g., Brooklyn, NY" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Pricing & Size</CardTitle>
                        <CardDescription>Set your price per square meter.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="size">Size (in square meters)</Label>
                            <Input id="size" type="number" placeholder="10" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="price">Price (per m² per month)</Label>
                            <Input id="price" type="number" placeholder="15" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Photos</CardTitle>
                        <CardDescription>A picture is worth a thousand words. Show off your space.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                    <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
                                </div>
                                <input id="dropzone-file" type="file" className="hidden" multiple />
                            </label>
                        </div> 
                    </CardContent>
                </Card>

                <div className="flex justify-end">
                    <Button type="submit" size="lg" variant="accent">Submit Listing</Button>
                </div>
            </form>
        </div>
    );
}
