import React from "react";
import { CalendarIcon, ChatBubbleLeftIcon, Cog6ToothIcon, StarIcon } from "@heroicons/react/24/outline";
import { Avatar, AvatarGroup, Badge, Button, Card, CardBody, CardFooter, CardHeader, Chip } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Landing() {
    const image_urls = [
      "https://pixabay.com/get/g8372c2956ff3cc7cc7ba3430a7bd49a6bcb57071577a2889a44cdb0d97cc5950eb8b83185f307ea2366f43698b28b94904376d79e8fbbf20166aa1ee6627714b_640.jpg",
      "https://pixabay.com/get/g59ed3062eec267034b89b305137de1958de8a8f49e4086fabdcfb69ab191d0fa123ce9717731950facca1f64f763f83fcf47e37c47ce49f88b255fb199951f5d_640.jpg",
      "https://pixabay.com/get/g04f338f9a26d88de4129a1f8c9751e0b0b43232702c23fffb3e099955a88a2d429ffcb6eb14452cdcaf1c6ff4ece9cd2371b118f2184483da295b6c0a77a56a7_640.jpg",
      "https://pixabay.com/get/g02bf878b04dc6bdd5d06392668b1a488f3f335b5296e296a1f9ab63a8b60349a1599ca1af63f4dc420fd37893214bf418cac273b479c09210e6d6eab307428c6_640.jpg",
      "https://pixabay.com/get/g5bbff450378ec48cd7d838e192a2cd9fe02b9cb84bfef8786b01fd0618cd7329753833674deab7412c699bfa923169c6665b93560c630d8bbbaff9e1d1b598cf_640.jpg",
      "https://pixabay.com/get/g83119512e713fe3cd5daf6c88ecec73bee6aaa6a76ca3aa2f59bc7d998e03f87c06b986446368ae5b7319ab45ed5125881eb4da3eb8846ec936c1e42db1e06ae_640.jpg",
      "https://pixabay.com/get/g46b827a357a0a6fa86b8adc91d53a8176ca7cf8f69de42b03f9795c07cda1b4eaa23ea9b1fd73a9f48d945b941e2f63a7e60e3957ac9d628ecfac7feac915655_640.jpg",
      "https://pixabay.com/get/gffc85da3219013db2d721972241e928ae8c2c23d5c2e104df0b03b72dd585ca9767c86b0e5722e5f06e00580353be6ec055c917fd92360fd0a9584d223bfc7a5_640.jpg",
      "https://pixabay.com/get/g53fc781952a10f447b3919bcc2a871e6142c9852803cf42dbda67d2be2ffc596fa6022696a45f718c9946a06fd3229fd386553669ec7c37a43b48bdd1814fca7_640.jpg"
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
          <section className="rounded-3xl overflow-hidden bg-[var(--color-surface)]/60 border border-[var(--color-border)] shadow-primary">
      <div className="relative isolate">
      <div className="absolute inset-0 bg-[var(--gradient-primary-accent)] opacity-20" />
      <div className="relative p-8 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      <div className="space-y-4">
      <Chip variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] w-fit">All-in-one daycare operations</Chip>
      <h1 className="text-[var(--color-text)] text-4xl md:text-5xl font-extrabold leading-tight">Simplify childcare administration</h1>
      <p className="text-[var(--color-text)]/80 text-base md:text-lg max-w-prose">Manage bookings, parent communication, daily reports, and staffing from a single, modern dashboard built for growing childcare centers.</p>
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
      <Link to="/dashboard">
      <Button size="md" className="rounded-full px-6 bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90 transition">Go to Dashboard</Button>
      </Link>
      <Link to="/help">
      <Button size="md" variant="bordered" className="rounded-full px-6 border-[var(--color-text)] text-[var(--color-text)] hover:bg-[var(--color-background)]/10 transition">Learn more</Button>
      </Link>
      </div>
      <div className="pt-4">
      <Chip variant="flat" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Trusted by 200+ centers</Chip>
      </div>
      </div>
      <Card className="bg-[var(--color-background)]/40 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-0">
      <div className="grid grid-cols-3 gap-2 p-2">
      {(image_urls && image_urls.length ? image_urls.slice(0,9) : [
      "https://picsum.photos/seed/kids1/300/200",
      "https://picsum.photos/seed/kids2/300/200",
      "https://picsum.photos/seed/kids3/300/200",
      "https://picsum.photos/seed/kids4/300/200",
      "https://picsum.photos/seed/kids5/300/200",
      "https://picsum.photos/seed/kids6/300/200",
      "https://picsum.photos/seed/kids7/300/200",
      "https://picsum.photos/seed/kids8/300/200",
      "https://picsum.photos/seed/kids9/300/200",
      ]).map((src, idx) => (
      <div key={idx} className="aspect-[4/3] rounded-xl overflow-hidden border border-[var(--color-border)]">
      <img src={src} alt={`gallery-${idx}`} className="w-full h-full object-cover" />
      </div>
      ))}
      </div>
      </CardBody>
      <CardFooter className="flex items-center justify-between px-4 py-3">
      <span className="text-[var(--color-text)] text-sm">Beautifully organized operations</span>
      <Chip size="sm" className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">New</Chip>
      </CardFooter>
      </Card>
      </div>
      </div>
      </section>
  <>
      {/* Feature cards */}
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] hover:shadow-primary transition-all">
      <CardHeader className="flex items-center gap-3 p-5">
      <CalendarIcon className="w-6 h-6 text-[var(--color-primary)]" />
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Smart Bookings</h3>
      </CardHeader>
      <CardBody className="px-5 pb-2">
      <p className="text-[var(--color-text)]/80 text-sm leading-relaxed">Flexible scheduling, waitlists, and calendar views help you fill rooms efficiently.</p>
      <div className="mt-4">
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Calendar · Waitlist</Chip>
      </div>
      </CardBody>
      <CardFooter className="px-5 pb-5">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Explore bookings</Button>
      </CardFooter>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] hover:shadow-primary transition-all">
      <CardHeader className="flex items-center gap-3 p-5">
      <ChatBubbleLeftIcon className="w-6 h-6 text-[var(--color-secondary)]" />
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Parent Communication</h3>
      </CardHeader>
      <CardBody className="px-5 pb-2">
      <p className="text-[var(--color-text)]/80 text-sm leading-relaxed">Announcements, messages, and daily reports keep families informed and engaged.</p>
      <div className="mt-4">
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Messages · Reports</Chip>
      </div>
      </CardBody>
      <CardFooter className="px-5 pb-5">
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">See communication</Button>
      </CardFooter>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] hover:shadow-primary transition-all">
      <CardHeader className="flex items-center gap-3 p-5">
      <Cog6ToothIcon className="w-6 h-6 text-[var(--color-accent)]" />
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Operations Toolkit</h3>
      </CardHeader>
      <CardBody className="px-5 pb-2">
      <p className="text-[var(--color-text)]/80 text-sm leading-relaxed">Staff scheduling, room capacity, and billing tools built for busy admins.</p>
      <div className="mt-4">
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Staff · Rooms</Chip>
      </div>
      </CardBody>
      <CardFooter className="px-5 pb-5">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Manage operations</Button>
      </CardFooter>
      </Card>

      {/* Trust indicators spanning full width on small screens, placed after cards */}
      <div className="lg:col-span-3 mt-2">
      <Card className="rounded-2xl bg-[var(--color-background)]/50 border border-[var(--color-border)]">
      <CardBody className="flex flex-col md:flex-row items-center justify-between gap-4 p-5">
      <div className="flex items-center gap-2">
      <StarIcon className="w-5 h-5 text-[var(--color-primary)]" />
      <p className="text-[var(--color-text)] text-sm">Loved by centers worldwide</p>
      </div>
      <AvatarGroup max={5} className="justify-center">
      {[1,2,3,4,5,6,7].map((i) => (
      <Avatar key={i} src={`https://i.pravatar.cc/150?img=${10 + i}`} className="w-8 h-8" />
      ))}
      </AvatarGroup>
      <div className="flex items-center gap-3">
      <Badge content="SOC2" color="success">
      <Button size="sm" className="rounded-full bg-[var(--color-surface)] text-[var(--color-text)]">Security</Button>
      </Badge>
      <Badge content="GDPR" color="primary">
      <Button size="sm" className="rounded-full bg-[var(--color-surface)] text-[var(--color-text)]">Compliance</Button>
      </Badge>
      </div>
      </CardBody>
      </Card>
      </div>
      </>

  <section className="rounded-3xl overflow-hidden border border-[var(--color-border)]">
  <Card className="bg-[var(--color-surface)]/70 rounded-3xl">
  <CardBody className="p-10 text-center">
  <h2 className="text-[var(--color-text)] text-3xl font-bold">Ready to streamline your center?</h2>
  <p className="text-[var(--color-text)]/80 mt-2">Start a free trial and explore all features of LittleNest Pro today.</p>
  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
  <Button className="rounded-full px-8 bg-[var(--color-primary)] text-[var(--color-text)]">Start free trial</Button>
  <Button variant="bordered" className="rounded-full px-8 border-[var(--color-text)] text-[var(--color-text)]">Book a demo</Button>
  </div>
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
