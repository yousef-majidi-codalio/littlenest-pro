import React from "react";
import { Card, CardBody, CardHeader, Chip, Switch, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Notifications() {
    const [items, setItems] = React.useState([
      { type: 'New booking', channel: 'Email', enabled: true },
      { type: 'Parent message', channel: 'In-app', enabled: true },
      { type: 'Daily report', channel: 'In-app', enabled: false },
    ]);
    const toggle = (i) => setItems((list) => list.map((it, idx) => idx===i ? { ...it, enabled: !it.enabled } : it));
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Notifications</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Notifications settings">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TYPE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">CHANNEL</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ENABLED</TableColumn>
      </TableHeader>
      <TableBody>
      {items.map((n, i) => (
      <TableRow key={i}>
      <TableCell className="text-[var(--color-text)]">{n.type}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{n.channel}</TableCell>
      <TableCell>
      <Switch isSelected={n.enabled} onValueChange={() => toggle(i)} size="sm">
      <span className="text-[var(--color-text)] ml-2">{n.enabled ? 'On' : 'Off'}</span>
      </Switch>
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
