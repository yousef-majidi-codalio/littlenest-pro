import React from "react";
import { CalendarIcon, FireIcon, PlusIcon, StarIcon, UserIcon } from "@heroicons/react/24/outline";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Progress, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Dashboard() {
    const [selectedRoom, setSelectedRoom] = React.useState('Sunshine');
    const capacity = 20;
    const enrolled = 16;
    const utilization = Math.round((enrolled / capacity) * 100);
    const activity = [
      { event: 'New booking approved', room: 'Sunshine', time: '2m ago' },
      { event: 'Daily report submitted', room: 'Explorer', time: '10m ago' },
      { event: 'Parent message received', room: 'Rainbow', time: '1h ago' },
      { event: 'Staff shift assigned', room: 'Ocean', time: '3h ago' },
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]"><Link to="/" className="text-[var(--color-text)]/80 hover:text-[var(--color-text)]">Home</Link></BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Dashboard</BreadcrumbItem>
      </Breadcrumbs>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="flex items-center justify-between p-6">
      <div>
      <h2 className="text-[var(--color-text)] text-2xl font-bold">Dashboard</h2>
      <p className="text-[var(--color-text)]/70 text-sm">Overview of key metrics and activity</p>
      </div>
      <div className="flex items-center gap-3">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Live</Chip>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">
      <PlusIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />New booking
      </Button>
      </div>
      </CardBody>
      </Card>
      </>
  <>
      {[
      { label: 'Bookings today', value: '28', icon: CalendarIcon, color: 'var(--color-primary)' },
      { label: 'Active rooms', value: '12', icon: StarIcon, color: 'var(--color-accent)' },
      { label: 'New parents', value: '6', icon: UserIcon, color: 'var(--color-secondary)' },
      { label: 'Utilization', value: '82%', icon: FireIcon, color: 'var(--color-primary)' },
      ].map((stat, idx) => (
      <Card key={idx} className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)] hover:shadow-primary transition">
      <CardBody className="p-5">
      <div className="flex items-start justify-between">
      <div>
      <p className="text-[var(--color-text)]/70 text-xs uppercase tracking-wide">{stat.label}</p>
      <p className="text-[var(--color-text)] text-2xl font-bold mt-1">{stat.value}</p>
      </div>
      <div className="p-2 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
      </div>
      </div>
      <div className="mt-4">
      <Tooltip content="Compared to last week" className="text-[var(--color-text)]">
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">+3.2%</Chip>
      </Tooltip>
      </div>
      </CardBody>
      </Card>
      ))}
      </>
  <>
      {/* Utilization panel */}
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-1">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Room Utilization</h3>
      </CardHeader>
      <CardBody className="p-5 space-y-4">
      <Select
      label="Room"
      selectedKeys={selectedRoom ? [selectedRoom] : []}
      onSelectionChange={(keys) => setSelectedRoom(Array.from(keys)[0] || "")}
      classNames={{
      trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      label: "text-[var(--color-text)]"
      }}
      >
      {['Sunshine', 'Explorer', 'Rainbow', 'Ocean'].map((name) => (
      <SelectItem key={name}>{name}</SelectItem>
      ))}
      </Select>
      <div className="space-y-2">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)]/70 text-sm">Current capacity</span>
      <span className="text-[var(--color-text)] text-sm font-semibold">{utilization}%</span>
      </div>
      <Progress value={utilization} aria-label="utilization" classNames={{ indicator: "bg-[var(--color-primary)]", track: "bg-[var(--color-border)]" }} />
      </div>
      <div className="grid grid-cols-2 gap-3 pt-2">
      <div className="p-3 rounded-xl bg-[var(--color-background)]/40 border border-[var(--color-border)]">
      <p className="text-[var(--color-text)]/70 text-xs">Enrolled</p>
      <p className="text-[var(--color-text)] text-lg font-semibold">{enrolled}</p>
      </div>
      <div className="p-3 rounded-xl bg-[var(--color-background)]/40 border border-[var(--color-border)]">
      <p className="text-[var(--color-text)]/70 text-xs">Available</p>
      <p className="text-[var(--color-text)] text-lg font-semibold">{capacity - enrolled}</p>
      </div>
      </div>
      </CardBody>
      </Card>

      {/* Recent activity table */}
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-2">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Recent Activity</h3>
      </CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Recent activity" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">EVENT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROOM</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TIME</TableColumn>
      </TableHeader>
      <TableBody>
      {activity.map((row, idx) => (
      <TableRow key={idx} className="hover:bg-[var(--color-background)]/40">
      <TableCell className="text-[var(--color-text)]">{row.event}</TableCell>
      <TableCell className="text-[var(--color-text)]/90">{row.room}</TableCell>
      <TableCell className="text-[var(--color-text)]/70">{row.time}</TableCell>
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
