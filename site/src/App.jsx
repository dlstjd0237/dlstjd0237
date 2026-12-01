import {useEffect, useState} from 'react';
import {Avatar} from '@astryxdesign/core/Avatar';
import {Button} from '@astryxdesign/core/Button';
import {ClickableCard} from '@astryxdesign/core/ClickableCard';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Text} from '@astryxdesign/core/Text';
import {Token} from '@astryxdesign/core/Token';
import {VStack} from '@astryxdesign/core/VStack';

const GH = 'https://github.com/dlstjd0237';

const NAV = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['open-source', 'Open source'],
  ['activity', 'Activity'],
];

const STACK = ['C#', 'C++', 'Python', 'Unity', 'Android', 'Git'];

const FOCUS = [
  ['Game client', 'Unity (C#) and C++ engines. Reusable FSM, UI and core modules that survive more than one project.'],
  ['QA automation', 'Image/UI-driven test automation, remote control of real devices, running an in-house device farm.'],
  ['Tooling', 'Editor extensions, asset pipelines and small desktop utilities that remove repetitive work.'],
];

const LANG = {'C#': '#178600', 'C++': '#f34b7d', Python: '#3572A5'};

const REPOS = [
  ['Unity_Core_Module', 'The core modules every one of my Unity projects starts from', 'C#'],
  ['BIS_FSM', 'Finite state machine framework used in production', 'C#'],
  ['BIS_UI', 'UI framework used in production', 'C#'],
  ['CSVtoData', 'CSV → typed runtime tables for Unity, MessagePack in builds', 'C#'],
  ['ai-tell-check', 'Claude Code skill that flags game art that looks AI-generated', 'Python'],
  ['Oxford_dict_lookup', 'Select a word, hit a hotkey, get the definition', 'Python'],
  ['NetCode', 'Game networking experiments', 'C#'],
];

const CONTRIBUTIONS = [
  ['DeviceFarmer/stf', 'stf'],
  ['DeviceFarmer/adbkit', 'adbkit'],
  ['AirtestProject/Airtest', 'Airtest'],
];

function useLiveRepos() {
  const [live, setLive] = useState(null);
  useEffect(() => {
    fetch('https://api.github.com/users/dlstjd0237/repos?per_page=100')
      .then(r => (r.ok ? r.json() : []))
      .then(data => data.length && setLive(Object.fromEntries(data.map(r => [r.name, r]))))
      .catch(() => {});
  }, []);
  return live;
}

function Section({id, title, children}) {
  return (
    <VStack as="section" id={id} gap={4}>
      <Text type="supporting" className="eyebrow">{title}</Text>
      {children}
    </VStack>
  );
}

export default function App() {
  const live = useLiveRepos();
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <header className="topbar" id="top">
        <HStack className="page" paddingBlock={2} gap={3} vAlign="center" hAlign="between">
          <Text weight="semibold" className="brand">Inseong Baek</Text>
          <HStack as="nav" className="nav" gap={0.5}>
            {NAV.map(([id, label]) => (
              <Button key={id} label={label} variant="ghost" size="sm" href={`#${id}`} />
            ))}
          </HStack>
        </HStack>
      </header>

      <VStack as="main" className="page" gap={12} paddingBlock={10}>
        <VStack as="section" gap={4}>
          <Avatar src="https://avatars.githubusercontent.com/u/123615243?v=4" name="Inseong Baek" size={72} tooltip={false} />
          <Heading level={1} className="hero-name">
            Game programmer building games and the tools behind them.
          </Heading>
          <Text as="p" size="lg" type="supporting">
            Based in South Korea. I work across game client code, QA automation and internal tooling — if a tool
            makes the team faster, I build it.
          </Text>
          <HStack gap={2} wrap="wrap">
            <Button label="GitHub" variant="primary" href={GH} target="_blank" rel="noopener noreferrer" />
            <Button label="solved.ac" href="https://solved.ac/profile/dlstjd0237" target="_blank" rel="noopener noreferrer" />
          </HStack>
        </VStack>

        <Section id="about" title="About">
          <Grid columns={{minWidth: 220}} gap={6}>
            {FOCUS.map(([title, desc]) => (
              <VStack key={title} gap={1}>
                <Heading level={3}>{title}</Heading>
                <Text type="supporting" as="p">{desc}</Text>
              </VStack>
            ))}
          </Grid>
          <HStack gap={1} wrap="wrap">
            {STACK.map(i => <Token key={i} label={i} />)}
          </HStack>
        </Section>

        <Section id="projects" title="Projects">
          <Grid columns={{minWidth: 260}} gap={3}>
            {REPOS.map(([name, desc, lang]) => (
              <ClickableCard key={name} label={name} href={`${GH}/${name}`} target="_blank" padding={4}>
                <VStack gap={2} height="100%">
                  <Text weight="semibold" maxLines={1}>{name}</Text>
                  <Text type="supporting" as="p">{desc}</Text>
                  <HStack gap={2} hAlign="between" vAlign="center">
                    <Text type="supporting" size="sm">
                      <span className="lang-dot" style={{background: LANG[lang]}} />
                      {lang}
                    </Text>
                    <Text type="supporting" size="sm" hasTabularNumbers>
                      {live?.[name]?.pushed_at?.slice(0, 10) ?? ''}
                    </Text>
                  </HStack>
                </VStack>
              </ClickableCard>
            ))}
          </Grid>
        </Section>

        <Section id="open-source" title="Open source">
          <HStack gap={2} wrap="wrap">
            {CONTRIBUTIONS.map(([upstream, fork]) => (
              <Button key={fork} label={upstream} href={`${GH}/${fork}`} target="_blank" rel="noopener noreferrer" />
            ))}
          </HStack>
        </Section>

        <Section id="activity" title="Activity">
          <a className="chart-panel" href={GH} target="_blank" rel="noopener noreferrer">
            <img className="stat-img" src="https://ghchart.rshah.org/40c463/dlstjd0237" alt="GitHub contribution graph" loading="lazy" />
          </a>
        </Section>

        <HStack as="footer" gap={3} vAlign="center" hAlign="between" wrap="wrap">
          <Text type="supporting" size="sm">© {new Date().getFullYear()} Inseong Baek</Text>
          <Button label="Back to top ↑" variant="ghost" size="sm" href="#top" />
        </HStack>
      </VStack>
    </>
  );
}
