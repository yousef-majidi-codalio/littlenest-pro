import React from "react";
import { Button, Card, CardBody, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Pendingbookings() {
    const rows = [
      { child: 'Leo P.', parent: 'Jon P.', room: 'Explorer', date: '2026-03-05' },
      { child: 'Nora B.', parent: 'Sam B.', room: 'Rainbow', date: '2026-03-06' },
      { child: 'Ava W.', parent: 'Maria W.', room: 'Sunshine', date: '2026-03-05' },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="p-0">
      <Table aria-label="Pending bookings table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">CHILD</TableColumn>
      <TableColumn className="text-[var(--color-text)]">PARENT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROOM</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r, idx) => (
      <TableRow key={idx} className="hover:bg-[var(--color-background)]/40">
      <TableCell className="text-[var(--color-text)]">{r.child}</TableCell>
      <TableCell className="text-[var(--color-text)]/90">{r.parent}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{r.room}</TableCell>
      <TableCell className="text-[var(--color-text)]/70">{r.date}</TableCell>
      <TableCell>
      <div className="flex items-center gap-2">
      <Button size="sm" className="rounded-full bg-[var(--color-secondary)] text-[var(--color-text)]">Approve</Button>
      <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">Decline</Button>
      <Chip size="sm" className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Pending</Chip>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </div>
    </div>
  );
}
