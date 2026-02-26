import React from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, DatePicker, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Pagination, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Staffsettings() {
    const [room, setRoom] = React.useState('All');
    const [role, setRole] = React.useState('Any');
    const [week, setWeek] = React.useState(new Date());
    const [page, setPage] = React.useState(1);
    const rows = [
      { name: 'Alex M.', role: 'Lead', room: 'Sunshine', active: true },
      { name: 'Jordan P.', role: 'Assistant', room: 'Explorer', active: true },
      { name: 'Taylor C.', role: 'Assistant', room: 'Rainbow', active: false },
    ];
    const [open, setOpen] = React.useState(false);
    const [staff, setStaff] = React.useState('');
    const [assignRoom, setAssignRoom] = React.useState('');
    const handleAssign = () => setOpen(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      {/* Toolbar */}
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="p-5 grid grid-cols-1 md:grid-cols-4 gap-3">
      <Select label="Room" selectedKeys={[room]} onSelectionChange={(k) => setRoom(String(Array.from(k)[0] || 'All'))} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      {['All','Sunshine','Explorer','Rainbow','Ocean'].map((r) => <SelectItem key={r}>{r}</SelectItem>)}
      </Select>
      <Select label="Role" selectedKeys={[role]} onSelectionChange={(k) => setRole(String(Array.from(k)[0] || 'Any'))} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      {['Any','Lead','Assistant'].map((r) => <SelectItem key={r}>{r}</SelectItem>)}
      </Select>
      <DatePicker label="Week of" value={week} onChange={setWeek} />
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(true)}><PlusIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />Assign</Button>
      </CardBody>
      </Card>

      {/* Staff table */}
      <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Staff</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Staff table">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROOM</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r, i) => (
      <TableRow key={i} className="hover:bg-[var(--color-surface)]/40">
      <TableCell className="text-[var(--color-text)]">{r.name}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{r.role}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{r.room}</TableCell>
      <TableCell>
      <Chip size="sm" className={`rounded-full ${r.active ? 'bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]' : 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]'}`}>{r.active ? 'Active' : 'Inactive'}</Chip>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex items-center justify-end p-4 border-t border-[var(--color-border)]">
      <Pagination total={8} page={page} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>

      {/* Assign modal */}
      <Modal isOpen={open} onClose={() => setOpen(false)} classNames={{ base: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl' }}>
      <ModalContent>
      <ModalHeader>Assign Staff to Room</ModalHeader>
      <ModalBody className="space-y-3">
      <Select label="Staff" selectedKeys={[staff]} onSelectionChange={(k) => setStaff(String(Array.from(k)[0] || ''))} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      {rows.map((r, i) => <SelectItem key={r.name}>{r.name}</SelectItem>)}
      </Select>
      <Select label="Room" selectedKeys={[assignRoom]} onSelectionChange={(k) => setAssignRoom(String(Array.from(k)[0] || ''))} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      {['Sunshine','Explorer','Rainbow','Ocean'].map((r) => <SelectItem key={r}>{r}</SelectItem>)}
      </Select>
      </ModalBody>
      <ModalFooter>
      <Button variant="bordered" className="rounded-xl border-[var(--color-text)] text-[var(--color-text)]" onPress={() => setOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={handleAssign}>Assign</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </>
      </div>
    </div>
  );
}
