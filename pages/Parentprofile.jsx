import { useParams } from "react-router-dom";
import React from "react";
import { PencilIcon } from "@heroicons/react/24/outline";
import { Avatar, Badge, Button, Card, CardBody, CardHeader, Chip, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";

export default function Parentprofile() {
    const name = 'Maria Williams';
    const email = 'maria.williams@example.com';
    const phone = '(555) 123-4567';
    const tier = 'Gold';
    const avatarUrl = 'https://i.pravatar.cc/150?img=5';
    const [tab, setTab] = React.useState('overview');
    const children = ['Ava'];
    const linked = [ { name: 'Ava Williams', room: 'Sunshine' } ];
    const messages = [
      { subject: 'Welcome to LittleNest Pro', preview: 'Thanks for joining! Here are tips to get started.' },
      { subject: 'Schedule update', preview: 'Can we move Ava to Tuesday mornings?' },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="p-5 flex items-center justify-between">
      <div className="flex items-center gap-4">
      <Avatar src={avatarUrl} className="w-16 h-16" />
      <div>
      <div className="flex items-center gap-2">
      <h2 className="text-[var(--color-text)] text-2xl font-bold">{name}</h2>
      <Badge content={tier} color="success">
      <span className="text-[var(--color-text)] text-xs px-2 py-1 rounded-full bg-[var(--color-background)]/50 border border-[var(--color-border)]">Tier</span>
      </Badge>
      </div>
      <p className="text-[var(--color-text)]/70 text-sm">{email} · {phone}</p>
      </div>
      </div>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]"><PencilIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />Edit profile</Button>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
      <CardBody className="p-5">
      <Tabs
      selectedKey={tab}
      onSelectionChange={(k) => setTab(String(k))}
      classNames={{ tabList: "bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-xl p-1", cursor: "bg-[var(--color-primary)] rounded-lg", tab: "rounded-lg text-[var(--color-text)]" }}
      >
      <Tab key="overview" title="Overview" />
      <Tab key="children" title={<div className="flex items-center gap-2">Children<Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{children.length}</Chip></div>} />
      <Tab key="billing" title="Billing" />
      </Tabs>
      </CardBody>
      </Card>
      </>

  <>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Linked Children</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Linked children">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">CHILD</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROOM</TableColumn>
      </TableHeader>
      <TableBody>
      {linked.map((c, i) => (
      <TableRow key={i}>
      <TableCell className="text-[var(--color-text)]">{c.name}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{c.room}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Recent Messages</h3></CardHeader>
      <CardBody className="p-5 space-y-3">
      {messages.map((m, i) => (
      <div key={i} className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <p className="text-[var(--color-text)] font-medium">{m.subject}</p>
      <p className="text-[var(--color-text)]/70 text-sm">{m.preview}</p>
      </div>
      ))}
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
