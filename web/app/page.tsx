"use client";

import {
  ArrowRight,
  BarChart3,
  Barcode,
  Check,
  ChevronRight,
  Cloud,
  Database,
  Package,
  Printer,
  ScanLine,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Store,
  Users,
  WifiOff,
  Zap,
} from "lucide-react";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

const features = [
  {
    icon: ScanLine,
    title: "Fast Billing",
    description:
      "Create bills in seconds with quick product search and barcode scanning.",
  },
  {
    icon: Package,
    title: "Inventory Management",
    description:
      "Track stock, get low-stock alerts, and manage your products effortlessly.",
  },
  {
    icon: Printer,
    title: "Print Receipts",
    description:
      "Connect Bluetooth thermal printers and print professional receipts.",
  },
  {
    icon: WifiOff,
    title: "Works Offline",
    description:
      "Keep selling even without internet. Your data syncs automatically later.",
  },
  {
    icon: Users,
    title: "Customer Management",
    description:
      "Keep customer details, purchase history, and outstanding payments organized.",
  },
  {
    icon: BarChart3,
    title: "Business Insights",
    description:
      "Understand your sales, revenue, products, and business performance.",
  },
];

const benefits = [
  "No expensive POS machine required",
  "Works even without internet",
  "Fast barcode & QR scanning",
  "Bluetooth thermal printer support",
  "Automatic cloud synchronization",
  "Simple and easy-to-use interface",
];

const plans = [
  {
    name: "Free",
    price: "₹0",
    description: "For small shops getting started.",
    features: [
      "Basic POS",
      "Up to 100 products",
      "Basic inventory",
      "Sales history",
      "Customer management",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "₹299",
    period: "/month",
    description: "For growing businesses.",
    features: [
      "Unlimited products",
      "Advanced inventory",
      "Unlimited sales",
      "Customer management",
      "Thermal printer support",
      "Advanced reports",
      "Cloud backup",
    ],
    popular: true,
  },
  {
    name: "Business",
    price: "₹699",
    period: "/month",
    description: "For teams and multiple devices.",
    features: [
      "Everything in Pro",
      "Multiple users",
      "Multiple devices",
      "Advanced analytics",
      "Priority support",
      "Business management",
    ],
    popular: false,
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen overflow-hidden bg-white text-slate-900">
        {/* =========================================================
          HERO
      ========================================================= */}

        <section className="relative overflow-hidden pt-32 lg:pt-40">
          {/* Background */}

          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-blue-100/50 blur-3xl" />

            <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-indigo-100/50 blur-3xl" />

            <div className="absolute -left-40 top-80 h-96 w-96 rounded-full bg-sky-100/40 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              {/* Badge */}

              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <Zap className="h-4 w-4" />
                The smarter POS for small businesses
              </div>

              {/* Heading */}

              <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                Your phone is now
                <br />
                <span className="bg-gradient-to-r from-sky-400 via-blue-600 to-indigo-700 bg-clip-text text-transparent">
                  your POS.
                </span>
              </h1>

              {/* Description */}

              <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                Sell faster, manage inventory, print receipts, and understand
                your business — all from one simple app.
              </p>

              {/* CTA */}

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/25 transition hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-blue-600/30 sm:w-auto">
                  Start for free
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>

                <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 sm:w-auto">
                  See how it works
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 text-sm text-slate-500">
                No credit card required · Start in minutes
              </p>
            </div>

            {/* =====================================================
              POS MOCKUP
          ===================================================== */}

            <div className="relative mx-auto mt-16 max-w-5xl">
              {/* Glow */}

              <div className="absolute left-1/2 top-10 h-64 w-3/4 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl" />

              {/* Dashboard */}

              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10">
                <div className="rounded-2xl bg-slate-50 p-4 sm:p-6">
                  {/* Fake Header */}

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        Welcome back
                      </p>

                      <h3 className="mt-1 text-lg font-bold text-slate-900">
                        Today's Overview
                      </h3>
                    </div>

                    <div className="hidden rounded-xl bg-white px-4 py-2 shadow-sm sm:block">
                      <p className="text-xs text-slate-400">Today</p>
                      <p className="text-sm font-bold text-slate-700">
                        October 03, 2026
                      </p>
                    </div>
                  </div>

                  {/* Stats */}

                  <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {[
                      {
                        label: "Today's Sales",
                        value: "₹24,580",
                        change: "+12.5%",
                      },
                      {
                        label: "Orders",
                        value: "128",
                        change: "+8.2%",
                      },
                      {
                        label: "Products",
                        value: "1,248",
                        change: "+24",
                      },
                      {
                        label: "Customers",
                        value: "486",
                        change: "+18",
                      },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-slate-200 bg-white p-4"
                      >
                        <p className="text-xs text-slate-400">{stat.label}</p>

                        <div className="mt-2 flex items-end justify-between gap-2">
                          <p className="text-xl font-black text-slate-900">
                            {stat.value}
                          </p>

                          <span className="text-xs font-semibold text-emerald-600">
                            {stat.change}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* POS Area */}

                  <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_320px]">
                    {/* Products */}

                    <div className="rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <h4 className="font-bold text-slate-900">Quick Sale</h4>

                        <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-400">
                          <Barcode className="h-4 w-4" />
                          Scan barcode
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {[
                          ["Fresh Milk", "₹65"],
                          ["Bread", "₹45"],
                          ["Coffee", "₹180"],
                          ["Biscuits", "₹35"],
                          ["Rice 5kg", "₹420"],
                          ["Cooking Oil", "₹160"],
                        ].map(([name, price]) => (
                          <div
                            key={name}
                            className="rounded-xl border border-slate-100 p-3 transition hover:border-blue-200 hover:bg-blue-50/50"
                          >
                            <div className="flex h-16 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50">
                              <Package className="h-7 w-7 text-blue-500" />
                            </div>

                            <p className="mt-2 truncate text-xs font-semibold text-slate-700">
                              {name}
                            </p>

                            <p className="mt-1 text-sm font-black text-slate-900">
                              {price}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Cart */}

                    <div className="rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900">
                          Current Sale
                        </h4>

                        <ShoppingCart className="h-5 w-5 text-blue-600" />
                      </div>

                      <div className="mt-5 space-y-4">
                        {[
                          ["Fresh Milk", "₹65 × 2"],
                          ["Bread", "₹45 × 1"],
                          ["Coffee", "₹180 × 1"],
                        ].map(([name, price]) => (
                          <div
                            key={name}
                            className="flex items-center justify-between"
                          >
                            <span className="text-sm text-slate-600">
                              {name}
                            </span>

                            <span className="text-sm font-semibold text-slate-900">
                              {price}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="my-5 border-t border-dashed border-slate-200" />

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-500">Subtotal</span>

                        <span className="font-semibold text-slate-900">
                          ₹355
                        </span>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm text-slate-500">Tax</span>

                        <span className="font-semibold text-slate-900">
                          ₹18
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="font-bold text-slate-900">Total</span>

                        <span className="text-2xl font-black text-blue-600">
                          ₹373
                        </span>
                      </div>

                      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-sm font-bold text-white">
                        Complete Sale
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}

              <div className="absolute -left-5 top-1/3 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl lg:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                    <Check className="h-5 w-5 text-emerald-600" />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Payment received</p>
                    <p className="font-bold text-slate-900">₹2,450</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-5 bottom-20 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl lg:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                    <Printer className="h-5 w-5 text-blue-600" />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Receipt printed</p>
                    <p className="font-bold text-slate-900">Order #10248</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
          TRUST
      ========================================================= */}

        <section className="border-y border-slate-100 bg-slate-50 py-7">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 text-center text-sm font-medium text-slate-500 lg:px-8">
            <span className="flex items-center gap-2">
              <Smartphone className="h-4 w-4" />
              Mobile First
            </span>

            <span className="hidden h-4 w-px bg-slate-300 sm:block" />

            <span className="flex items-center gap-2">
              <WifiOff className="h-4 w-4" />
              Offline Ready
            </span>

            <span className="hidden h-4 w-px bg-slate-300 sm:block" />

            <span className="flex items-center gap-2">
              <Printer className="h-4 w-4" />
              Thermal Printing
            </span>

            <span className="hidden h-4 w-px bg-slate-300 sm:block" />

            <span className="flex items-center gap-2">
              <Cloud className="h-4 w-4" />
              Cloud Sync
            </span>
          </div>
        </section>

        {/* =========================================================
          FEATURES
      ========================================================= */}

        <section id="features" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Everything you need
              </span>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Run your entire shop
                <br />
                from one app.
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-500">
                Hisably brings billing, inventory, customers, payments, and
                business insights together in one simple POS.
              </p>
            </div>

            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 transition group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-slate-900">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {feature.description}
                    </p>

                    <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-blue-600 opacity-0 transition group-hover:opacity-100">
                      Learn more
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
          OFFLINE SECTION
      ========================================================= */}

        <section className="overflow-hidden bg-slate-950 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-sky-400">
                  Never stop selling
                </span>

                <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
                  Your business shouldn't depend on Wi-Fi.
                </h2>

                <p className="mt-6 text-lg leading-8 text-slate-400">
                  Hisably is built offline-first. Continue billing, checking
                  products, and managing your business even when your internet
                  connection goes down.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    "Sell without internet",
                    "Local data storage",
                    "Automatic sync when connected",
                    "Reliable transaction queue",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm font-medium text-slate-200"
                    >
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20">
                        <Check className="h-3.5 w-3.5 text-sky-400" />
                      </div>

                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Offline visual */}

              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-blue-600/20 blur-3xl" />

                <div className="relative mx-auto max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl">
                  <div className="rounded-[1.5rem] bg-white p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-slate-400">Connection</p>

                        <div className="mt-1 flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />

                          <span className="font-bold text-slate-900">
                            Offline
                          </span>
                        </div>
                      </div>

                      <WifiOff className="h-6 w-6 text-slate-400" />
                    </div>

                    <div className="my-6 h-px bg-slate-100" />

                    <div className="rounded-2xl bg-emerald-50 p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100">
                          <Check className="h-5 w-5 text-emerald-600" />
                        </div>

                        <div>
                          <p className="font-bold text-slate-900">
                            Sale completed
                          </p>

                          <p className="text-xs text-slate-500">
                            Will sync when online
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 p-4">
                      <span className="text-sm text-slate-500">
                        Pending sync
                      </span>

                      <span className="font-bold text-blue-600">3 items</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
          HOW IT WORKS
      ========================================================= */}

        <section id="how-it-works" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Simple by design
              </span>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Start selling in minutes.
              </h2>
            </div>

            <div className="relative mt-16 grid gap-10 md:grid-cols-3">
              {/* Connecting line */}

              <div className="absolute left-1/6 right-1/6 top-12 hidden h-px bg-gradient-to-r from-blue-200 via-indigo-300 to-blue-200 md:block" />

              {[
                {
                  number: "01",
                  icon: Smartphone,
                  title: "Create your store",
                  description:
                    "Set up your business, add your products, and you're ready to go.",
                },
                {
                  number: "02",
                  icon: ShoppingCart,
                  title: "Start selling",
                  description:
                    "Scan products, add them to the cart, and complete the sale.",
                },
                {
                  number: "03",
                  icon: BarChart3,
                  title: "Grow your business",
                  description:
                    "Track sales, manage inventory, and understand what sells.",
                },
              ].map((step) => {
                const Icon = step.icon;

                return (
                  <div key={step.number} className="relative z-10 text-center">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border-8 border-white bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-xl shadow-blue-600/20">
                      <Icon className="h-8 w-8" />
                    </div>

                    <span className="mt-5 block text-xs font-black tracking-widest text-blue-600">
                      {step.number}
                    </span>

                    <h3 className="mt-2 text-xl font-bold text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
          BENEFITS
      ========================================================= */}

        <section className="bg-slate-50 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-2">
              <div className="relative">
                <div className="absolute -inset-8 rounded-full bg-blue-100 blur-3xl" />

                <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-8 text-white shadow-2xl shadow-blue-900/20 sm:p-10">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
                      <Store className="h-7 w-7" />
                    </div>

                    <div>
                      <p className="text-sm text-blue-100">
                        Your business, simplified
                      </p>

                      <h3 className="text-2xl font-black">
                        Everything in one place.
                      </h3>
                    </div>
                  </div>

                  <div className="mt-10 space-y-4">
                    {benefits.map((benefit) => (
                      <div
                        key={benefit}
                        className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3"
                      >
                        <Check className="h-4 w-4 shrink-0 text-sky-300" />

                        <span className="text-sm font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
                    <div>
                      <p className="text-xs text-blue-200">Built for</p>

                      <p className="mt-1 font-bold">
                        Small & growing businesses
                      </p>
                    </div>

                    <Smartphone className="h-8 w-8 text-blue-200" />
                  </div>
                </div>
              </div>

              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                  Built for real businesses
                </span>

                <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                  Less complexity.
                  <br />
                  More business.
                </h2>

                <p className="mt-6 text-lg leading-8 text-slate-500">
                  Whether you run a grocery store, clothing shop, electronics
                  store, pharmacy, café, or local business, Hisably gives you
                  the tools you need without unnecessary complexity.
                </p>

                <button className="group mt-8 flex items-center gap-2 font-bold text-blue-600">
                  Explore all features
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
          PRICING
      ========================================================= */}

        <section id="pricing" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Simple pricing
              </span>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Start free. Grow when you’re ready.
              </h2>

              <p className="mt-5 text-lg text-slate-500">
                Choose a plan that fits your business.
              </p>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative rounded-3xl border p-7 ${
                    plan.popular
                      ? "border-blue-500 bg-gradient-to-b from-blue-50 to-white shadow-xl shadow-blue-600/10"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-bold text-white">
                      Most popular
                    </div>
                  )}

                  <h3 className="text-xl font-bold text-slate-900">
                    {plan.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {plan.description}
                  </p>

                  <div className="mt-6">
                    <span className="text-4xl font-black text-slate-950">
                      {plan.price}
                    </span>

                    {plan.period && (
                      <span className="text-sm text-slate-500">
                        {plan.period}
                      </span>
                    )}
                  </div>

                  <button
                    className={`mt-7 w-full rounded-xl py-3 text-sm font-bold transition ${
                      plan.popular
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    Get started
                  </button>

                  <div className="my-7 h-px bg-slate-100" />

                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Includes
                  </p>

                  <ul className="mt-4 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-slate-600"
                      >
                        <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
          SECURITY
      ========================================================= */}

        <section className="border-y border-slate-100 bg-slate-50 py-16">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 px-5 sm:flex-row lg:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                <ShieldCheck className="h-7 w-7 text-blue-600" />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Your business data matters.
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Secure authentication, protected APIs, and reliable backups.
                </p>
              </div>
            </div>

            <div className="flex gap-7 text-sm font-medium text-slate-500">
              <span className="flex items-center gap-2">
                <Database className="h-4 w-4" />
                Secure data
              </span>

              <span className="flex items-center gap-2">
                <Cloud className="h-4 w-4" />
                Cloud backup
              </span>
            </div>
          </div>
        </section>

        {/* =========================================================
          CTA
      ========================================================= */}

        <section className="relative overflow-hidden py-24 lg:py-32">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800" />

          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />

          <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-indigo-400/30 blur-3xl" />

          <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Ready to simplify
              <br />
              your business?
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Start billing, managing inventory, and growing your business with
              Hisably today.
            </p>

            <button className="group mt-9 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-bold text-blue-700 shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl">
              Get started for free
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>

            <p className="mt-5 text-sm text-blue-200">
              No credit card required
            </p>
          </div>
        </section>

        {/* =========================================================
          FOOTER
      ========================================================= */}

       
      </main>
      <Footer />
    </>
  );
}
