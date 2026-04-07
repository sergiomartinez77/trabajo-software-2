'use client';

import { useState } from 'react';
import {
  Container, Title, Text, Card, Grid, List, ThemeIcon,
  Button, TextInput, Group, Switch
} from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';

export default function HomePage() {
  const [section, setSection] = useState(0);
  const [dark, setDark] = useState(false);

  const sections = [
    <ReactSection key="react" />,
    <NextSection key="next" />,
    <MantineSection key="mantine" />,
    <IntegrationSection key="integration" />,
  ];

  return (
    <div style={{ background: dark ? '#0f172a' : '#f8f9fa', minHeight: '100vh', color: dark ? 'white' : 'black' }}>
      <Container size="lg" py="xl">

        {/* HEADER */}
        <Group justify="space-between" mb="md">
          <Title>Presentación Tecnologías</Title>
          <Switch
            checked={dark}
            onChange={(e) => setDark(e.currentTarget.checked)}
            label="Modo oscuro"
          />
        </Group>

        {/* SLIDE */}
        {sections[section]}

        {/* BOTONES */}
        <Group justify="center" mt="xl">
          <Button
            disabled={section === 0}
            onClick={() => setSection(section - 1)}
          >
            Anterior
          </Button>

          <Button
            disabled={section === sections.length - 1}
            onClick={() => setSection(section + 1)}
          >
            Siguiente
          </Button>
        </Group>

      </Container>
    </div>
  );
}

// ---------------- SECCIONES ----------------

function ReactSection() {
  return (
    <Card shadow="md" p="lg" withBorder>
      <Title order={2}>React</Title>
      <Text mb="sm">Biblioteca para crear interfaces dinámicas con componentes.</Text>
      <Counter />
      <List mt="md" icon={<ThemeIcon color="blue"><IconCheck size={16} /></ThemeIcon>}>
        <List.Item>useState para manejar estado</List.Item>
        <List.Item>Actualización en tiempo real</List.Item>
      </List>
    </Card>
  );
}

function NextSection() {
  return (
    <Card shadow="md" p="lg" withBorder>
      <Title order={2}>Next.js</Title>
      <Text mb="sm">Framework que mejora rendimiento con SSR.</Text>
      <Text>Esta página carga rápido gracias al renderizado en servidor.</Text>
      <List mt="md" icon={<ThemeIcon color="blue"><IconCheck size={16} /></ThemeIcon>}>
        <List.Item>SSR</List.Item>
        <List.Item>Routing automático</List.Item>
      </List>
    </Card>
  );
}

function MantineSection() {
  return (
    <Card shadow="md" p="lg" withBorder>
      <Title order={2}>Mantine</Title>
      <Text mb="sm">Librería UI para diseño rápido.</Text>
      <DemoForm />
      <List mt="md" icon={<ThemeIcon color="blue"><IconCheck size={16} /></ThemeIcon>}>
        <List.Item>Componentes listos</List.Item>
        <List.Item>Diseño moderno</List.Item>
      </List>
    </Card>
  );
}

function IntegrationSection() {
  return (
    <Card shadow="md" p="lg" withBorder>
      <Title order={2}>Integración</Title>
      <Grid>
        <Grid.Col span={4}><Card withBorder><Text>React: lógica</Text></Card></Grid.Col>
        <Grid.Col span={4}><Card withBorder><Text>Next: rendimiento</Text></Card></Grid.Col>
        <Grid.Col span={4}><Card withBorder><Text>Mantine: UI</Text></Card></Grid.Col>
      </Grid>
    </Card>
  );
}

// ---------------- DEMOS ----------------

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Text>Contador: {count}</Text>
      <Button mt="sm" onClick={() => setCount(count + 1)}>Incrementar</Button>
    </div>
  );
}

function DemoForm() {
  const [value, setValue] = useState('');
  return (
    <div>
      <TextInput
        placeholder="Escribe algo"
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
      />
      <Text mt="sm">Valor: {value}</Text>
    </div>
  );
}
