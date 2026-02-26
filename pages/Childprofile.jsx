import { useParams } from "react-router-dom";
import React from "react";
import { PencilIcon } from "@heroicons/react/24/outline";
import { Avatar, Badge, Button, Card, CardBody, CardHeader, Chip, Pagination, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";

export default function Childprofile() {
    const params = {};
    const name = 'Ava Williams';
    const parent = 'Maria Williams';
    const room = 'Sunshine';
    const dob = '2019-06-21';
    const avatarUrl = 'https://i.pravatar.cc/150?img=32';
    const [tab, setTab] = React.useState('overview');
    const stats = { bookings: 42, reports: 128 };
    const [page1, setPage1] = React.useState(1);
    const bookings = [
      { date: '2026-03-05', room: 'Sunshine' },
      { date: '2026-03-12', room: 'Explorer' },
      { date: '2026-03-19', room: 'Rainbow' },
    ];
    const reports = [
      { date: '2026-03-05', summary: 'Great nap, ate 80% of lunch' },
      { date: '2026-03-06', summary: 'Played outdoors, art time' },
      { date: '2026-03-07', summary: 'Learning colors and shapes' },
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
      <Badge content={room} color="primary">
      <span className="text-[var(--color-text)] text-xs px-2 py-1 rounded-full bg-[var(--color-background)]/50 border border-[var(--color-border)]">Room</span>
      </Badge>
      </div>
      <p className="text-[var(--color-text)]/70 text-sm">DOB: {dob} · Parent: {parent}</p>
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
      <Tab key="overview" title="Overview">
      <div className="grid grid-cols-2 gap-3 mt-4">
      <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]"><p className="text-[var(--color-text)]/70 text-xs">All-time bookings</p><p className="text-[var(--color-text)] text-lg font-semibold">{stats.bookings}</p></div>
      <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]"><p className="text-[var(--color-text)]/70 text-xs">Reports</p><p className="text-[var(--color-text)] text-lg font-semibold">{stats.reports}</p></div>
      </div>
      </Tab>
      <Tab key="health" title="Health" />
      <Tab key="notes" title="Notes" />
      </Tabs>
      </CardBody>
      </Card>
      </>

  <>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Bookings</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Child bookings">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROOM</TableColumn>
      </TableHeader>
      <TableBody>
      {bookings.map((b, i) => (
      <TableRow key={i} className="hover:bg-[var(--color-background)]/40">
      <TableCell className="text-[var(--color-text)]">{b.date}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{b.room}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex items-center justify-end p-4 border-t border-[var(--color-border)]">
      <Pagination total={4} page={page1} onChange={setPage1} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Daily Reports</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Daily reports">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">SUMMARY</TableColumn>
      </TableHeader>
      <TableBody>
      {reports.map((r, i) => (
      <TableRow key={i} className="hover:bg-[var(--color-background)]/40">
      <TableCell className="text-[var(--color-text)]">{r.date}</TableCell>
      <TableCell className="text-[var(--color-text)]/80">{r.summary}</TableCell>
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
