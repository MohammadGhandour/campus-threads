import { cn } from "@/lib/utils";
import { LucideIcon, Palette, Shield, Sparkles, Truck } from "lucide-react";

type BeltItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const ITEMS: BeltItem[] = [
  { icon: Sparkles, title: "AI Design Tools", description: "Create unique designs in seconds" },
  { icon: Palette, title: "Premium Quality", description: "High-quality materials" },
  { icon: Truck, title: "Fast Shipping", description: "Free shipping over $50" },
  { icon: Shield, title: "Secure Checkout", description: "Safe & encrypted payments" },
];

export default function Belt() {
  return (
    <section className="border-y border-border bg-card py-12">
      <div className="wrapper">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, description }, index) => (
            <div key={title} className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Icon size={24} className={cn("text-primary", !index && "animate-rock")} />
              </div>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
