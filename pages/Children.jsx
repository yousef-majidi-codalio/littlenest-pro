import React from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Children() {
    const reports = [
      { child: 'Ava W.', room: 'Sunshine', date: '2026-03-05', status: 'Published' },
      { child: 'Leo P.', room: 'Explorer', date: '2026-03-05', status: 'Draft' },
      { child: 'Nora B.', room: 'Rainbow', date: '2026-03-06', status: 'Published' },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]"><Link to="/" className="text-[var(--color-text)]/80 hover:text-[var(--color-text)]">Home</Link></BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Children</BreadcrumbItem>
      </Breadcrumbs>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="flex items-center justify-between p-5">
      <div>
      <h2 className="text-[var(--color-text)] text-xl font-bold">Children</h2>
      <p className="text-[var(--color-text)]/70 text-sm">Manage child profiles and reports</p>
      </div>
      <div className="flex items-center gap-2">
      <Link to="/children/list"><Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">View list</Button></Link>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]"><PlusIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />Add child</Button>
      </div>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <Tabs classNames={{ tabList: "bg-[var(--color-background)]/50 border border-[var(--color-border)] rounded-xl p-1", cursor: "bg-[var(--color-primary)] rounded-lg", tab: "rounded-lg text-[var(--color-text)]" }}>
      <Tab key="overview" title="Overview" />
      <Tab key="reports" title={<div className="flex items-center gap-2">Reports<Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">12</Chip></div>} />
      <Tab key="attendance" title="Attendance" />
      </Tabs>
      </CardBody>
      </Card>
      </>
  <>
      {/* Stats */}
      <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
      <CardBody className="p-5 space-y-3">
      <div className="p-3 rounded-xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <p className="text-[var(--color-text)]/70 text-xs">Total children</p>
      <p className="text-[var(--color-text)] text-2xl font-bold">124</p>
      </div>
      <div className="p-3 rounded-xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <p className="text-[var(--color-text)]/70 text-xs">New this month</p>
      <p className="text-[var(--color-text)] text-2xl font-bold">18</p>
      </div>
      </CardBody>
      </Card>

      {/* Recent reports */}
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-2">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Recent Reports</h3>
      </CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Recent reports" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">CHILD</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROOM</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {reports.map((r, idx) => (
      <TableRow key={idx} className="hover:bg-[var(--color-background)]/40">
      <TableCell className="text-[var(--color-text)]">{r.child}</TableCell>
      <TableCell className="text-[var(--color-text)]/90">{r.room}</TableCell>
      <TableCell className="text-[var(--color-text)]/70">{r.date}</TableCell>
      <TableCell>
      <Chip size="sm" className={`rounded-full ${r.status === 'Published' ? 'bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]' : 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]'}`}>{r.status}</Chip>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
