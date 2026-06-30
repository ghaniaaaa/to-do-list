"use client";

import { SegmentedControl, Center, Box } from "@mantine/core";
import { useRouter, usePathname } from "next/navigation";
import { IconListCheck, IconHistory } from "@tabler/icons-react";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Box mb="xl">
      <Center>
        <SegmentedControl
          radius="xl"
          size="md"
          data={[
            {
              value: '/',
              label: (
                <Center style={{ gap: 10 }}>
                  <IconListCheck size={16} />
                  <span>My Tasks</span>
                </Center>
              ),
            },
            {
              value: '/history',
              label: (
                <Center style={{ gap: 10 }}>
                  <IconHistory size={16} />
                  <span>Completed Tasks</span>
                </Center>
              ),
            },
          ]}
          // Cek URL sekarang, kalau /history set value ke sana, kalau bukan (home) set ke /
          value={pathname === '/history' ? '/history' : '/'}
          onChange={(value) => router.push(value)}
          color="blue" // Warna indikator aktif
          style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} // Sedikit shadow biar pop
        />
      </Center>
    </Box>
  );
}