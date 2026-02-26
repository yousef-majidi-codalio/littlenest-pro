import React from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Parents() {
    const convos = [
      { parent: 'Maria W.', subject: 'Late pickup today', status: 'Open' },
      { parent: 'Jon P.', subject: 'Allergy info update', status: 'Closed' },
      { parent: 'Sam B.', subject: 'Schedule change', status: 'Open' },
    ];
    const announcements = [
      { title: 'Picture Day next Thursday', date: 'Mar 5, 2026' },
      { title: 'Closed for holiday on Mar 29', date: 'Mar 2, 2026' },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]"><Link to="/" className="text-[var(--color-text)]/80 hover:text-[var(--color-text)]">Home</Link></BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Parents</BreadcrumbItem>
      </Breadcrumbs>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="flex items-center justify-between p-5">
      <div>
      <h2 className="text-[var(--color-text)] text-xl font-bold">Parents</h2>
      <p className="text-[var(--color-text)]/70 text-sm">CRM for family engagement</p>
      </div>
      <div className="flex items-center gap-2">
      <Link to="/parents/list"><Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">View list</Button></Link>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]"><PlusIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />Add parent</Button>
      </div>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <Tabs classNames={{ tabList: "bg-[var(--color-background)]/50 border border-[var(--color-border)] rounded-xl p-1", cursor: "bg-[var(--color-primary)] rounded-lg", tab: "rounded-lg text-[var(--color-text)]" }}>
      <Tab key="overview" title="Overview" />
      <Tab key="conversations" title="Conversations" />
      <Tab key="billing" title="Billing" />
      </Tabs>
      </CardBody>
      </Card>
      </>
  <>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-2">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Recent Conversations</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Recent conversations">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">PARENT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">SUBJECT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {convos.map((c, i) => (
      <TableRow key={i} className="hover:bg-[var(--color-background)]/40">
      <TableCell className="text-[var(--color-text)]">{c.parent}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{c.subject}</TableCell>
      <TableCell>
      <Chip size="sm" className={`rounded-full ${c.status==='Open' ? 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]' : 'bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]'}`}>{c.status}</Chip>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-5 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Announcements</h3>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">New announcement</Button>
      </CardHeader>
      <CardBody className="p-5 space-y-3">
      {announcements.map((a, i) => (
      <div key={i} className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <p className="text-[var(--color-text)] font-medium">{a.title}</p>
      <p className="text-[var(--color-text)]/70 text-sm">{a.date}</p>
      </div>
      ))}
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
