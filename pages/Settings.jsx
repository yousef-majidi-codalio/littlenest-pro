import React from "react";
import { Cog6ToothIcon, CurrencyDollarIcon, UserIcon } from "@heroicons/react/24/outline";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Settings() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Breadcrumbs className="text-[var(--color-text)] md:col-span-3">
      <BreadcrumbItem className="text-[var(--color-text)]"><Link to="/" className="text-[var(--color-text)]/80 hover:text-[var(--color-text)]">Home</Link></BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Settings</BreadcrumbItem>
      </Breadcrumbs>

      {[ 
      { key: 'general', title: 'General', desc: 'Organization profile and facility info', to: '/settings/general' },
      { key: 'pricing', title: 'Pricing', desc: 'Plans, discounts, and billing', to: '/settings/pricing' },
      { key: 'staff', title: 'Staff', desc: 'Schedules and assignments', to: '/settings/staff' },
      ].map((s) => (
      <Card key={s.key} className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] hover:shadow-primary transition">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">{s.title}</h3>
      </CardHeader>
      <CardBody className="p-5 pt-0">
      <p className="text-[var(--color-text)]/80 text-sm">{s.desc}</p>
      <Link to={s.to} className="inline-block mt-4">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
      </Link>
      </CardBody>
      </Card>
      ))}
      </>
      </div>
    </div>
  );
}
