import React from "react";
import { Button, Card, CardBody, CardHeader, Input, Select, SelectItem, Switch, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Generalsettings() {
    const [org, setOrg] = React.useState('LittleNest Daycare');
    const [tz, setTz] = React.useState('UTC');
    const [openEnroll, setOpenEnroll] = React.useState(true);
    const rooms = [ { name: 'Sunshine', capacity: 20 }, { name: 'Explorer', capacity: 18 }, { name: 'Rainbow', capacity: 16 } ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-2">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Organization</h3></CardHeader>
      <CardBody className="p-5 space-y-4">
      <Input label="Organization name" value={org} onValueChange={setOrg} classNames={{ inputWrapper: 'bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <Select label="Timezone" selectedKeys={[tz]} onSelectionChange={(k) => setTz(String(Array.from(k)[0] || 'UTC'))} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      {['UTC','EST','CST','PST'].map((z) => <SelectItem key={z}>{z}</SelectItem>)}
      </Select>
      <Switch isSelected={openEnroll} onValueChange={setOpenEnroll} size="sm"><span className="text-[var(--color-text)] ml-2">Open enrollment</span></Switch>
      <div className="pt-2 flex items-center gap-3">
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">Cancel</Button>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Rooms</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Rooms table">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">ROOM</TableColumn>
      <TableColumn className="text-[var(--color-text)]">CAPACITY</TableColumn>
      </TableHeader>
      <TableBody>
      {rooms.map((r, i) => (
      <TableRow key={i}>
      <TableCell className="text-[var(--color-text)]">{r.name}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{r.capacity}</TableCell>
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
