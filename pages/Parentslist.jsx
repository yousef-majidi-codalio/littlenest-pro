import React from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, Chip, Input, Pagination, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Parentslist() {
    const [q, setQ] = React.useState('');
    const [status, setStatus] = React.useState('Any');
    const [page, setPage] = React.useState(1);
    const rows = Array.from({length: 10}).map((_, i) => ({ id: i+1, name: ['Maria','Jon','Sam','Kim','Alex','Jordan','Pat','Taylor','Chris','Jamie'][i], email: `parent${i+1}@mail.com`, status: i%4===0 ? 'Inactive' : 'Active' }));
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
      <Input
      aria-label="Search parents"
      placeholder="Search by name or email"
      value={q}
      onValueChange={setQ}
      classNames={{ inputWrapper: "bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      className="md:col-span-2"
      />
      <Select label="Status" selectedKeys={status ? [status] : []} onSelectionChange={(k) => setStatus(Array.from(k)[0] || '')} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      {['Any','Active','Inactive'].map((s) => <SelectItem key={s}>{s}</SelectItem>)}
      </Select>
      <Button variant="bordered" className="rounded-xl border-[var(--color-text)] text-[var(--color-text)]">Clear</Button>
      </div>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="p-0">
      <Table aria-label="Parents list" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">PARENT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">EMAIL</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r) => (
      <TableRow key={r.id} className="hover:bg-[var(--color-background)]/40 cursor-pointer">
      <TableCell>
      <div className="flex items-center gap-3">
      <Avatar src={`https://i.pravatar.cc/150?img=${40 + r.id}`} className="w-7 h-7" />
      <span className="text-[var(--color-text)]">{r.name}</span>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)]/80">{r.email}</TableCell>
      <TableCell>
      <Chip size="sm" className={`rounded-full ${r.status === 'Active' ? 'bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]' : 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]'}`}>{r.status}</Chip>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex items-center justify-end p-4 border-t border-[var(--color-border)]">
      <Pagination total={6} page={page} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
