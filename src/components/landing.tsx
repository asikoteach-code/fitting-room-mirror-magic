import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, ArrowUpRight, BarChart3, Camera, Check, ChevronRight, CircleCheck, Layers3, Maximize, Monitor, MoveRight, Play, Scan, ShieldCheck, ShoppingBag, Sparkles, Store, Users, WandSparkles, X, Zap } from "lucide-react";
import { toast } from "sonner";
import { Brand } from "./brand";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitDemoRequest } from "@/lib/demo-requests.functions";
import { initialProducts } from "@/lib/demo-data";

function DemoDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const submit = useServerFn(submitDemoRequest);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", storeName: "", phone: "", message: "", trap: "" });
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (!result.ok) { toast.error("We couldn’t save your request. Please try again."); return; }
      setSent(true);
    },
    onError: () => toast.error("Please check your details and try again."),
  });
  function onSubmit(event: FormEvent) {
    event.preventDefault();
    mutation.mutate({ data: form });
  }
  return (
    <Dialog open={open} onOpenChange={(value) => { onOpenChange(value); if (!value) setTimeout(() => setSent(false), 200); }}>
      <DialogContent className="max-w-xl rounded-3xl border-border bg-card p-7 shadow-lift sm:p-9">
        {sent ? (
          <div className="py-8 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-accent text-gold-foreground"><CircleCheck className="size-7" /></span>
            <DialogTitle className="mt-6 text-3xl font-medium tracking-[-0.04em]">Your demo is on our radar.</DialogTitle>
            <DialogDescription className="mx-auto mt-3 max-w-sm leading-6">Thank you, {form.name}. We’ve received your request for {form.storeName} and will be in touch.</DialogDescription>
            <Button className="mt-7 rounded-full px-6" onClick={() => onOpenChange(false)}>Back to FITTORA</Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">A fitting room for what’s next</p>
              <DialogTitle className="pt-2 text-3xl font-medium tracking-[-0.04em]">See FITTORA in your store.</DialogTitle>
              <DialogDescription className="leading-6">Tell us a little about your retail space. We’ll tailor the walkthrough to you.</DialogDescription>
            </DialogHeader>
            <form onSubmit={onSubmit} className="mt-2 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="demo-name">Your name</Label><Input id="demo-name" required minLength={2} maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-11 rounded-xl" placeholder="Alex Morgan" /></div>
              <div className="space-y-2"><Label htmlFor="demo-email">Work email</Label><Input id="demo-email" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-11 rounded-xl" placeholder="alex@yourstore.com" /></div>
              <div className="space-y-2 sm:col-span-2"><Label htmlFor="demo-store">Store name</Label><Input id="demo-store" required minLength={2} maxLength={120} value={form.storeName} onChange={(e) => setForm({ ...form, storeName: e.target.value })} className="h-11 rounded-xl" placeholder="Your clothing store" /></div>
              <div className="space-y-2 sm:col-span-2"><Label htmlFor="demo-phone">Phone <span className="font-normal text-muted-foreground">(optional)</span></Label><Input id="demo-phone" type="tel" maxLength={40} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-11 rounded-xl" placeholder="+1 555 000 0000" /></div>
              <div className="space-y-2 sm:col-span-2"><Label htmlFor="demo-message">What would you like to explore?</Label><Textarea id="demo-message" maxLength={1000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="min-h-24 rounded-xl" placeholder="Number of stores, kiosk plans, or any questions…" /></div>
              <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.trap} onChange={(e) => setForm({ ...form, trap: e.target.value })} />
              <Button type="submit" disabled={mutation.isPending} className="h-12 rounded-full sm:col-span-2">{mutation.isPending ? "Sending your request…" : "Request my demo"}<ArrowRight /></Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

const features = [
  { icon: Scan, title: "True-to-catalog try-on", text: "Every experience starts with the garments already on your shop floor." },
  { icon: Monitor, title: "Made for the big screen", text: "Purpose-built touch interactions for 43–65 inch in-store displays." },
  { icon: Layers3, title: "Effortless catalog control", text: "Manage products, sizes, colors and availability from one calm workspace." },
  { icon: BarChart3, title: "Retail intelligence", text: "See what customers try, love and return to—without guesswork." },
  { icon: ShieldCheck, title: "Private by design", text: "Session data is temporary, with store-by-store data isolation." },
  { icon: Zap, title: "Ready when you are", text: "A modular provider layer makes connecting your try-on API straightforward." },
];

const plans = [
  { name: "Studio", price: "$149", description: "For an independent boutique ready to innovate.", features: ["1 kiosk device", "Up to 100 products", "Core analytics", "Email support"] },
  { name: "Boutique", price: "$249", description: "For growing stores that want deeper insight.", features: ["Up to 3 kiosk devices", "Up to 500 products", "Advanced analytics", "Priority support"], featured: true },
  { name: "Flagship", price: "$399", description: "For multi-location retail and signature experiences.", features: ["Up to 10 kiosk devices", "Unlimited products", "Multi-store analytics", "Dedicated onboarding"] },
];

const faqs = [
  ["Does FITTORA replace my existing store systems?", "No. FITTORA adds an in-store discovery and virtual fitting layer. Your team manages a dedicated garment catalog, while the modular backend can later connect to your existing inventory tools."],
  ["What hardware does the kiosk need?", "A landscape touchscreen between 43 and 65 inches, a compatible camera, and a modern browser. The interface is designed for Full HD and scales cleanly to larger displays."],
  ["Is the virtual try-on included in this demo?", "The product demo includes camera access and the complete fitting journey, clearly labelled as demo mode. Live AI rendering requires an AnyWear Studio connection and provider credentials."],
  ["What happens to customer images?", "The demo does not upload customer video. The architecture is designed for temporary sessions and explicit cleanup when a customer finishes or the kiosk times out."],
  ["Can I manage more than one store?", "Yes. The data model is multi-tenant from the start, with separate store catalogs, kiosk devices, analytics and team access."],
];

export function LandingPage() {
  const [demoOpen, setDemoOpen] = useState(false);
  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-6 lg:px-12">
          <Brand />
          <nav className="hidden items-center gap-8 text-[13px] font-medium text-muted-foreground md:flex" aria-label="Main navigation">
            <a href="#experience" className="transition-colors hover:text-foreground">Experience</a>
            <a href="#platform" className="transition-colors hover:text-foreground">Platform</a>
            <a href="#pricing" className="transition-colors hover:text-foreground">Pricing</a>
            <a href="#faq" className="transition-colors hover:text-foreground">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className="hidden h-10 items-center rounded-full px-4 text-[13px] font-medium transition-colors hover:bg-secondary sm:inline-flex">Sign in</Link>
            <Button onClick={() => setDemoOpen(true)} className="h-10 rounded-full px-5 text-[13px]">Book a demo<ArrowUpRight /></Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative mx-auto grid max-w-[1440px] gap-12 px-6 pb-20 pt-36 lg:min-h-[860px] lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-12 lg:pb-24 lg:pt-32">
          <div className="max-w-2xl animate-fade-up lg:pb-6">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border bg-card px-3.5 py-2 text-[11px] font-medium tracking-wide text-muted-foreground shadow-soft"><Sparkles className="size-3.5 text-gold" />THE NEW FITTING ROOM IS HERE</div>
            <h1 className="text-balance text-[clamp(3.4rem,6.4vw,6.6rem)] font-medium leading-[0.94] tracking-[-0.075em]">Try before you buy.<span className="block text-gold">Without changing.</span></h1>
            <p className="mt-7 max-w-xl text-balance text-lg leading-8 text-muted-foreground">Transform your clothing store into a smart shopping experience with AI-powered virtual fitting technology.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => setDemoOpen(true)} className="h-14 rounded-full px-7 text-sm">Book a demo<ArrowRight /></Button>
              <Button size="lg" variant="outline" asChild className="h-14 rounded-full border-foreground/15 bg-transparent px-7 text-sm shadow-none"><Link to="/login">Explore platform<MoveRight /></Link></Button>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Check className="size-3.5 text-gold" />No changing rooms needed</span>
              <span className="inline-flex items-center gap-2"><Check className="size-3.5 text-gold" />Built for physical retail</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[650px] animate-fade-up lg:mx-0 lg:justify-self-end" style={{ animationDelay: "100ms" }}>
            <div className="relative overflow-hidden rounded-[26px] bg-secondary shadow-lift">
              <img src="/images/fittora-smart-mirror.jpg" alt="Customer using FITTORA's interactive smart mirror in a premium boutique" className="aspect-[4/5] w-full object-cover" fetchPriority="high" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-foreground/50 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-primary-foreground/20 bg-foreground/65 p-4 text-primary-foreground backdrop-blur-xl sm:bottom-7 sm:left-7 sm:right-7">
                <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-primary-foreground/10"><Scan className="size-5 text-gold" /></span><div><p className="text-sm font-medium">Virtual fitting in progress</p><p className="mt-0.5 text-[11px] text-primary-foreground/65">Aria Coat · Camel · Size M</p></div></div>
                <span className="hidden rounded-full border border-primary-foreground/20 px-3 py-1.5 text-[10px] uppercase tracking-widest sm:block">Demo</span>
              </div>
            </div>
            <div className="absolute -left-4 top-14 hidden rounded-2xl border bg-card p-4 shadow-lift sm:block lg:-left-10">
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Customer engagement</p><p className="mt-2 text-2xl font-medium tracking-tight">+38.4%</p><p className="mt-1 text-[11px] text-success">↑ 8.2% this month</p>
            </div>
          </div>
        </section>

        <section className="border-y bg-card">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-center gap-x-14 gap-y-6 px-6 py-8 text-[13px] font-semibold tracking-[0.22em] text-muted-foreground/65 sm:justify-between">
            <span>ATELIER NO. 8</span><span>NOMA</span><span>FORME</span><span className="hidden sm:inline">MONOCHROME</span><span className="hidden md:inline">THE EDIT</span>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-[1320px] px-6 py-24 lg:py-36">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div><p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">A simpler way to shop</p><h2 className="mt-5 max-w-md text-4xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-5xl">From “maybe” to “I love it.”</h2></div>
            <p className="max-w-xl self-end text-lg leading-8 text-muted-foreground lg:justify-self-end">Three effortless steps turn browsing into a personal fitting experience—without queues, crowded changing rooms, or uncertainty.</p>
          </div>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {[
              { n: "01", icon: ShoppingBag, title: "Choose your look", text: "Browse your store’s real collection on a beautiful, intuitive touchscreen." },
              { n: "02", icon: Camera, title: "Step into frame", text: "Stand in front of the smart mirror. Simple positioning guidance does the rest." },
              { n: "03", icon: WandSparkles, title: "See it on you", text: "Explore styles, colors and sizes in real time with the connected try-on provider." },
            ].map((step) => <article key={step.n} className="group rounded-3xl border bg-card p-7 shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:p-9"><div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-2xl bg-secondary text-foreground"><step.icon className="size-5" /></span><span className="text-xs font-medium tracking-[0.2em] text-gold">{step.n}</span></div><h3 className="mt-14 text-2xl font-medium tracking-[-0.04em]">{step.title}</h3><p className="mt-3 leading-7 text-muted-foreground">{step.text}</p></article>)}
          </div>
        </section>

        <section id="experience" className="bg-kiosk px-6 py-24 text-primary-foreground lg:py-32">
          <div className="mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <div className="mx-auto max-w-lg overflow-hidden rounded-[28px] border border-primary-foreground/15 bg-kiosk-card p-3 shadow-lift">
                <div className="relative overflow-hidden rounded-[20px]"><img src="/images/fittora-women.jpg" alt="Woman in an elegant neutral outfit for the virtual try-on experience" loading="lazy" className="aspect-[4/5] w-full object-cover" /><div className="absolute left-4 top-4 rounded-full bg-foreground/60 px-3 py-2 text-[10px] uppercase tracking-[0.16em] backdrop-blur-md">Demo visualization</div><div className="absolute inset-x-5 bottom-5 grid grid-cols-3 gap-2">{initialProducts.slice(0, 3).map((product, index) => <div key={product.id} className={`rounded-xl border bg-kiosk/70 p-1.5 backdrop-blur-md ${index === 0 ? "border-gold" : "border-primary-foreground/15"}`}><img src={product.image} alt="" className="aspect-square w-full rounded-lg object-cover" /></div>)}</div></div>
              </div>
              <div className="absolute -right-2 top-16 hidden rounded-2xl border border-primary-foreground/15 bg-kiosk-card p-4 shadow-lift sm:block"><p className="text-[10px] uppercase tracking-widest text-kiosk-muted">Selected size</p><div className="mt-3 flex gap-2 text-xs">{["XS", "S", "M", "L"].map((size) => <span key={size} className={`grid size-8 place-items-center rounded-lg ${size === "M" ? "bg-gold text-gold-foreground" : "bg-primary-foreground/5"}`}>{size}</span>)}</div></div>
            </div>
            <div className="order-1 lg:order-2 lg:pl-8"><p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">The virtual try-on experience</p><h2 className="mt-5 text-balance text-4xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl">A mirror that knows your collection.</h2><p className="mt-6 max-w-lg text-lg leading-8 text-kiosk-muted">FITTORA turns a moment of curiosity into a confident decision. Customers can explore more of your collection, at their own pace, with an experience that feels entirely natural.</p><ul className="mt-9 space-y-5">{["Large, touch-first controls", "Real products, colors and available sizes", "Clear camera positioning guidance", "Automatic, private session cleanup"].map((item) => <li key={item} className="flex items-center gap-3 text-sm"><CircleCheck className="size-5 text-gold" />{item}</li>)}</ul><Button asChild size="lg" className="mt-10 h-13 rounded-full bg-gold px-6 text-gold-foreground hover:bg-gold/90"><Link to="/kiosk/$storeSlug" params={{ storeSlug: "atelier-no-8" }}>Try the kiosk demo<Play /></Link></Button></div>
          </div>
        </section>

        <section id="platform" className="mx-auto max-w-[1320px] px-6 py-24 lg:py-36">
          <div className="mx-auto max-w-3xl text-center"><p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">For clothing store owners</p><h2 className="mt-5 text-balance text-4xl font-medium leading-[1.07] tracking-[-0.055em] sm:text-6xl">The technology disappears.<br />The experience stays.</h2><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">One beautifully simple platform for your team on the floor, your customers at the mirror, and your business behind the scenes.</p></div>
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{features.map((feature) => <article key={feature.title} className="rounded-3xl border bg-card p-7"><feature.icon className="size-6 text-gold" strokeWidth={1.5} /><h3 className="mt-7 text-lg font-medium tracking-[-0.025em]">{feature.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.text}</p></article>)}</div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:pb-36">
          <div className="mx-auto max-w-[1400px] rounded-[32px] bg-secondary px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-[0.72fr_1.28fr]"><div><p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">Your retail command center</p><h2 className="mt-5 text-4xl font-medium leading-[1.08] tracking-[-0.05em] sm:text-5xl">Know what your customers want to wear.</h2><p className="mt-6 leading-7 text-muted-foreground">Track engagement, discover your most tried-on pieces, and keep every kiosk healthy from a dashboard that makes complex retail feel simple.</p><Button variant="outline" asChild className="mt-8 h-12 rounded-full border-foreground/15 bg-card px-6"><Link to="/login">Explore owner dashboard<ArrowRight /></Link></Button></div>
              <div className="overflow-hidden rounded-[22px] border bg-card shadow-lift"><div className="flex h-12 items-center justify-between border-b px-5"><div className="flex gap-1.5"><span className="size-2 rounded-full bg-border" /><span className="size-2 rounded-full bg-border" /><span className="size-2 rounded-full bg-gold" /></div><span className="text-[10px] text-muted-foreground">Atelier No. 8 · Overview</span></div><div className="grid grid-cols-[80px_1fr] sm:grid-cols-[120px_1fr]"><div className="border-r p-4"><Brand className="scale-50 origin-left" /><div className="mt-8 space-y-3">{[1,2,3,4,5].map((n) => <div key={n} className={`h-2 rounded-full ${n === 1 ? "bg-gold" : "bg-secondary"}`} />)}</div></div><div className="p-4 sm:p-7"><div className="grid grid-cols-3 gap-2 sm:gap-4">{[["Products","30"],["Try-ons","12,840"],["Active kiosks","2"]].map(([label,value]) => <div key={label} className="rounded-xl border p-3 sm:p-4"><p className="text-[8px] text-muted-foreground sm:text-[10px]">{label}</p><p className="mt-1 text-base font-medium sm:text-2xl">{value}</p></div>)}</div><div className="mt-4 rounded-xl border p-4 sm:p-5"><div className="flex justify-between"><span className="text-[10px] font-medium sm:text-xs">Virtual try-ons</span><span className="text-[8px] text-success sm:text-[10px]">+18.2%</span></div><div className="mt-6 flex h-28 items-end gap-2 sm:h-36">{[36,48,42,59,68,84,72,62,76,90,82,96].map((height, i) => <span key={i} className={`flex-1 rounded-t-sm ${i === 11 ? "bg-gold" : "bg-secondary"}`} style={{ height: `${height}%` }} />)}</div></div></div></div></div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1320px] px-6 pb-24 lg:pb-36"><div className="grid gap-5 md:grid-cols-3">{[{ icon: Users, value: "2.4×", title: "More discovery", text: "Customers explore more of the collection without waiting for a fitting room." },{ icon: ShoppingBag, value: "+38%", title: "Stronger engagement", text: "Turn passive browsing into an interactive moment with your brand." },{ icon: BarChart3, value: "100%", title: "Actionable insight", text: "Every session helps you understand the products customers gravitate toward." }].map((item) => <div key={item.title} className="border-t border-foreground/20 pt-7"><item.icon className="size-5 text-gold" /><p className="mt-8 text-5xl font-medium tracking-[-0.06em]">{item.value}</p><h3 className="mt-3 font-medium">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p></div>)}</div></section>

        <section id="pricing" className="border-y bg-card px-6 py-24 lg:py-32"><div className="mx-auto max-w-[1200px]"><div className="text-center"><p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">Simple, scalable pricing</p><h2 className="mt-5 text-4xl font-medium tracking-[-0.055em] sm:text-5xl">Start with one mirror.<br />Grow at your own pace.</h2><p className="mt-5 text-muted-foreground">Monthly plans for physical clothing stores. Try-on provider usage is billed separately.</p></div><div className="mt-14 grid gap-5 lg:grid-cols-3">{plans.map((plan) => <article key={plan.name} className={`relative rounded-3xl border p-8 ${plan.featured ? "border-gold bg-background shadow-lift" : "bg-card"}`}>{plan.featured && <span className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-gold-foreground">Most popular</span>}<h3 className="text-lg font-medium">{plan.name}</h3><p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">{plan.description}</p><p className="mt-8"><span className="text-5xl font-medium tracking-[-0.06em]">{plan.price}</span><span className="text-sm text-muted-foreground"> / month</span></p><Button onClick={() => setDemoOpen(true)} variant={plan.featured ? "default" : "outline"} className="mt-8 h-12 w-full rounded-full">Choose {plan.name}</Button><ul className="mt-8 space-y-4">{plan.features.map((feature) => <li key={feature} className="flex items-center gap-3 text-sm"><Check className="size-4 text-gold" />{feature}</li>)}</ul></article>)}</div></div></section>

        <section id="faq" className="mx-auto max-w-[1100px] px-6 py-24 lg:py-32"><div className="grid gap-12 md:grid-cols-[0.65fr_1.35fr]"><div><p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">Questions, answered</p><h2 className="mt-5 text-4xl font-medium tracking-[-0.05em]">A few things you may be wondering.</h2></div><div className="divide-y border-y">{faqs.map(([question, answer]) => <details key={question} className="group py-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-medium leading-6">{question}<span className="grid size-8 shrink-0 place-items-center rounded-full border text-lg font-normal transition-transform group-open:rotate-45">+</span></summary><p className="pr-10 pt-4 text-sm leading-7 text-muted-foreground">{answer}</p></details>)}</div></div></section>

        <section className="px-4 pb-4 sm:px-6 sm:pb-6"><div className="mx-auto max-w-[1400px] overflow-hidden rounded-[30px] bg-kiosk px-6 py-20 text-center text-primary-foreground lg:py-28"><span className="mx-auto grid size-12 place-items-center rounded-2xl border border-primary-foreground/15"><Maximize className="size-5 text-gold" /></span><h2 className="mx-auto mt-8 max-w-4xl text-balance text-4xl font-medium leading-[1.05] tracking-[-0.06em] sm:text-6xl">Your store is already extraordinary.<br /><span className="text-gold">Let the fitting room catch up.</span></h2><p className="mx-auto mt-6 max-w-xl leading-7 text-kiosk-muted">See how FITTORA can create a new reason for customers to step inside, stay longer and discover more.</p><Button onClick={() => setDemoOpen(true)} size="lg" className="mt-9 h-14 rounded-full bg-gold px-8 text-gold-foreground hover:bg-gold/90">Book your personal demo<ArrowRight /></Button></div></section>
      </main>

      <footer className="mx-auto max-w-[1320px] px-6 py-14"><div className="grid gap-10 border-b pb-12 md:grid-cols-[1.4fr_0.6fr_0.6fr_0.8fr]"><div><Brand /><p className="mt-5 max-w-xs text-sm leading-6 text-muted-foreground">AI-powered virtual fitting rooms for the world’s most thoughtful clothing stores.</p></div><div><p className="text-xs font-medium uppercase tracking-widest">Platform</p><div className="mt-5 grid gap-3 text-sm text-muted-foreground"><a href="#experience">Experience</a><a href="#platform">For owners</a><a href="#pricing">Pricing</a></div></div><div><p className="text-xs font-medium uppercase tracking-widest">Explore</p><div className="mt-5 grid gap-3 text-sm text-muted-foreground"><Link to="/login">Store dashboard</Link><Link to="/kiosk/$storeSlug" params={{ storeSlug: "atelier-no-8" }}>Kiosk demo</Link><button onClick={() => setDemoOpen(true)} className="text-left">Book a demo</button></div></div><div><p className="text-xs font-medium uppercase tracking-widest">Designed for retail</p><p className="mt-5 text-sm leading-6 text-muted-foreground">Large screens. Real clothes.<br />More confident customers.</p></div></div><div className="flex flex-col gap-3 pt-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between"><p>© 2026 FITTORA. All rights reserved.</p><p>Virtual fitting, thoughtfully reimagined.</p></div></footer>
      <DemoDialog open={demoOpen} onOpenChange={setDemoOpen} />
    </div>
  );
}
