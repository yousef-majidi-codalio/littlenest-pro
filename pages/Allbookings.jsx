import React from "react";
import { Card, CardBody, Chip, Pagination, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from "@heroui/react";

export default function Allbookings() {
    const [page, setPage] = React.useState(1);
    const rows = [
      { child: 'Ava W.', parent: 'Maria W.', room: 'Sunshine', date: '2026-03-05', status: 'Approved' },
      { child: 'Leo P.', parent: 'Jon P.', room: 'Explorer', date: '2026-03-05', status: 'Pending' },
      { child: 'Nora B.', parent: 'Sam B.', room: 'Rainbow', date: '2026-03-06', status: 'Declined' },
      { child: 'Mia L.', parent: 'Kim L.', room: 'Ocean', date: '2026-03-06', status: 'Approved' },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="p-0">
      <Table aria-label="All bookings table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">CHILD</TableColumn>
      <TableColumn className="text-[var(--color-text)]">PARENT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROOM</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r, idx) => (
      <TableRow key={idx} className="hover:bg-[var(--color-background)]/40 cursor-pointer">
      <TableCell className="text-[var(--color-text)]">{r.child}</TableCell>
      <TableCell className="text-[var(--color-text)]/90">{r.parent}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{r.room}</TableCell>
      <TableCell className="text-[var(--color-text)]/70">{r.date}</TableCell>
      <TableCell>
      <Tooltip content={r.status} className="text-[var(--color-text)]">
      <Chip size="sm" className={`rounded-full ${r.status === 'Approved' ? 'bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]' : r.status === 'Pending' ? 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]' : 'bg-[var(--color-primary)]/15 text-[var(--color-primary)]'}`}>{r.status}</Chip>
      </Tooltip>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex items-center justify-end p-4 border-t border-[var(--color-border)]">
      <Pagination total={10} page={page} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>
      </div>
    </div>
  );
}
