import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User, Package, Store, Truck, LogOut, ChevronRight } from "lucide-react";
import Link from "next/link";

const menuItems = [
    { icon: User, label: "Account Details", href: "#" },
    { icon: Package, label: "My Orders", href: "/orders" },
    { icon: Store, label: "Store Owner Portal", href: "/store" },
    { icon: Truck, label: "Delivery Partner Portal", href: "/delivery" },
];

export default function ProfilePage() {
    return (
        <div className="container mx-auto py-8 px-4 md:px-6">
            <Card className="max-w-2xl mx-auto">
                <CardHeader className="flex flex-col items-center text-center">
                    <Avatar className="w-24 h-24 mb-4">
                        <AvatarImage src="https://picsum.photos/seed/avatar/200" alt="User" data-ai-hint="user avatar" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-2xl font-bold font-headline">John Doe</CardTitle>
                    <p className="text-muted-foreground">+1 (555) 555-5555</p>
                </CardHeader>
                <CardContent>
                    <ul className="grid gap-2">
                        {menuItems.map((item) => (
                             <li key={item.label}>
                                <Link href={item.href}>
                                    <Button variant="ghost" className="w-full justify-between h-14 text-base">
                                        <div className="flex items-center gap-4">
                                            <item.icon className="h-5 w-5 text-muted-foreground" />
                                            <span>{item.label}</span>
                                        </div>
                                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                                    </Button>
                                </Link>
                                <Separator />
                            </li>
                        ))}
                    </ul>
                    <div className="mt-6">
                         <Button variant="destructive" className="w-full h-12 text-base">
                            <LogOut className="mr-2 h-5 w-5" />
                            Log Out
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
