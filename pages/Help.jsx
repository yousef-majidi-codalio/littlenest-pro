import React from "react";
import { Button, Card, CardBody, CardHeader, Input, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Help() {
    const [q, setQ] = React.useState('');
    const faqs = [
      { q: 'How do I invite staff?', a: 'Go to Settings > Staff and use the Assign button.' },
      { q: 'Where can I export bookings?', a: 'From the Bookings page, click Export.' },
      { q: 'How do I switch to light theme?', a: 'Use the theme toggle at the top right.' },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
    <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Search Help</h3></CardHeader>
    <CardBody className="p-5 flex flex-col sm:flex-row gap-3">
    <Input aria-label="Search help" placeholder="Describe your issue..." value={q} onValueChange={setQ} classNames={{ inputWrapper: 'bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }} />
    <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => { /* search placeholder */ }}>Search</Button>
    </CardBody>
    </Card>
  <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">FAQs</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="FAQ list">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">QUESTION</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ANSWER</TableColumn>
      </TableHeader>
      <TableBody>
      {faqs.map((f, i) => (
      <TableRow key={i}>
      <TableCell className="text-[var(--color-text)]">{f.q}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{f.a}</TableCell>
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
