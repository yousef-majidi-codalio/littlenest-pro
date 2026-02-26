import React from "react";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Input, Switch, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Textarea } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Communication() {
    const [title, setTitle] = React.useState('');
    const [message, setMessage] = React.useState('');
    const [urgent, setUrgent] = React.useState(false);
    const handleSend = () => { /* submit placeholder */ };
    const items = [
      { title: 'Picture Day next Thursday', date: 'Mar 5, 2026', status: 'Sent' },
      { title: 'Closed for holiday on Mar 29', date: 'Mar 2, 2026', status: 'Draft' },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]"><Link to="/" className="text-[var(--color-text)]/80 hover:text-[var(--color-text)]">Home</Link></BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Communication</BreadcrumbItem>
      </Breadcrumbs>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Compose Announcement</h3></CardHeader>
      <CardBody className="p-5 space-y-4">
      <Input label="Title" value={title} onValueChange={setTitle} classNames={{ inputWrapper: 'bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <Textarea label="Message" value={message} onValueChange={setMessage} minRows={4} classNames={{ inputWrapper: 'bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <div className="flex items-center justify-between">
      <Switch isSelected={urgent} onValueChange={setUrgent} size="sm"> <span className="text-[var(--color-text)] ml-2">Mark as urgent</span> </Switch>
      <div className="flex items-center gap-2">
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">Save draft</Button>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={handleSend}>Send</Button>
      </div>
      </div>
      </CardBody>
      </Card>
      </>
  <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Recent Announcements</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Announcements list">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TITLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {items.map((a, i) => (
      <TableRow key={i} className="hover:bg-[var(--color-background)]/40">
      <TableCell className="text-[var(--color-text)]">{a.title}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{a.date}</TableCell>
      <TableCell>
      <Chip size="sm" className={`rounded-full ${a.status==='Sent' ? 'bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]' : 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]'}`}>{a.status}</Chip>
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
