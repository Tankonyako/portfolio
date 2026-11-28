'use client';

import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Messages } from '@/i18n';
import { format } from '@/i18n/format';
import { scramble } from '@/lib/glyphs';
import { MOTION } from '@/constants';
import { skillIcons } from '@/content/skill-icons';
import { prefersReducedMotion } from '@/lib/motion';
import { Beam, Button, Card, Dropdown, GlitchText, Grid, LevelMeter, ListItem, Mark, SearchField, Stack, Text } from '@/ui';
import { arrangeSkills, sortKeys, splitMatch, type SortKey } from './arrange';
import type { SkillGroup, SkillItem } from './model';
import { createIndex, searchSkills } from './search';
import { playTransition, snapshot, type LayoutSnapshot, type TransitionKind } from './transition';

export type ExplorerCopy = Pick<
    Messages['skills'],
    'searchLabel' | 'searchPlaceholder' | 'sortLabel' | 'sortButton' | 'sort' | 'showAll' | 'showLess' | 'noMatch' | 'hint'
>;

type Props = {
    groups: SkillGroup[];
    copy: ExplorerCopy;
};

type Reveal = ReadonlyMap<string, string>;

type PendingTransition = {
    before: LayoutSnapshot;
    kind: TransitionKind;
};

const NAME_REVEAL_MS = 520;
const NAME_STAGGER_MS = 32;

function revealFrame(skills: SkillItem[], startedAt: number, now: number): Reveal | null
{
    const labels = new Map<string, string>();

    skills.forEach((skill, i) =>
    {
        const progress = (now - startedAt - i * NAME_STAGGER_MS) / NAME_REVEAL_MS;

        if (progress < 1)
        {
            labels.set(skill.id, scramble(skill.name, progress));
        }
    });

    return labels.size ? labels : null;
}

export function SkillsExplorer({ groups, copy }: Props)
{
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState<SortKey>('level');
    const [expanded, setExpanded] = useState<ReadonlySet<string>>(() => new Set());
    const [reveal, setReveal] = useState<Reveal | null>(null);

    const gridRef = useRef<HTMLDivElement>(null);
    const beamRef = useRef<HTMLDivElement>(null);
    const pending = useRef<PendingTransition | null>(null);
    const revealLoop = useRef<number | undefined>(undefined);

    const index = useMemo(
        () =>
            createIndex(
                groups.flatMap((group) =>
                    group.skills.map((skill) => ({
                        id: skill.id,
                        terms: skill.terms,
                        aliases: skill.aliases,
                        categoryTerms: group.terms,
                        categoryAliases: group.aliases,
                    }))),
            ),
        [groups],
    );

    const trimmed = query.trim();
    const result = useMemo(() => (trimmed ? searchSkills(index, trimmed) : null), [index, trimmed]);
    const view = useMemo(
        () => arrangeSkills(groups, { sort, scores: result?.scores ?? null, expanded }),
        [groups, sort, result, expanded],
    );

    useLayoutEffect(() =>
    {
        const transition = pending.current;
        const grid = gridRef.current;
        const beam = beamRef.current;

        if (!transition || !grid || !beam)
        {
            return;
        }

        pending.current = null;
        playTransition(grid, beam, transition.before, transition.kind, trimmed.length > 0);

        const skills = view.groups.flatMap((group) => group.skills);
        const startedAt = Date.now();

        const step = () =>
        {
            const frame = revealFrame(skills, startedAt, Date.now());

            setReveal(frame);

            if (!frame)
            {
                window.clearInterval(revealLoop.current);
            }
        };

        window.clearInterval(revealLoop.current);
        revealLoop.current = window.setInterval(step, MOTION.frameMs);
        step();
    }, [view, trimmed]);

    useLayoutEffect(() => () => window.clearInterval(revealLoop.current), []);

    const transitionTo = (kind: TransitionKind, apply: () => void) =>
    {
        if (gridRef.current && !prefersReducedMotion())
        {
            pending.current = { before: snapshot(gridRef.current), kind };
        }

        apply();
    };

    const toggleGroup = (id: string) =>
    {
        transitionTo('toggle', () =>
        {
            setExpanded((current) =>
            {
                const next = new Set(current);

                if (!next.delete(id))
                {
                    next.add(id);
                }

                return next;
            });
        });
    };

    const hint = result?.conversion && view.count
        ? format(copy.hint[result.conversion.kind], { from: result.conversion.from, to: result.conversion.to })
        : null;

    return (
        <>
            <Stack direction="row" gap="sm" align="center">
                <SearchField
                    label={copy.searchLabel}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder={copy.searchPlaceholder}
                    value={query}
                    onChange={(event) => transitionTo('search', () => setQuery(event.target.value))}
                />

                <Dropdown
                    label={format(copy.sortButton, { sort: copy.sort[sort] })}
                    title={copy.sortLabel}
                    value={sort}
                    options={sortKeys.map((key) => ({ value: key, label: copy.sort[key] }))}
                    onChange={(key) =>
                    {
                        if (key !== sort)
                        {
                            transitionTo('sort', () => setSort(key));
                        }
                    }}
                />
            </Stack>

            {hint && <Text variant="small">↳ {hint}</Text>}

            <Grid ref={gridRef} min={340} gap="md">
                <Beam ref={beamRef} />

                {view.groups.map((group) => (
                    <Card key={group.id} variant="card" data-card={group.id}>
                        <GlitchText as="h3" variant="card" text={group.title} gap={45} />

                        <Stack as="ul" gap="3xs">
                            {group.skills.map((skill) => (
                                <SkillItemRow
                                    key={skill.id}
                                    group={group.id}
                                    skill={skill}
                                    label={reveal?.get(skill.id)}
                                    highlights={result?.highlights ?? []}
                                />
                            ))}
                        </Stack>

                        {group.collapsible && (
                            <Button variant="dashed" block onClick={() => toggleGroup(group.id)}>
                                {expanded.has(group.id) ? copy.showLess : format(copy.showAll, { count: group.total })}
                            </Button>
                        )}
                    </Card>
                ))}
            </Grid>

            {view.count === 0 && <Card variant="empty">{format(copy.noMatch, { query: trimmed })}</Card>}
        </>
    );
}

type RowProps = {
    group: string;
    skill: SkillItem;
    label: string | undefined;
    highlights: readonly string[];
};

function SkillItemRow({ group, skill, label, highlights }: RowProps)
{
    const [before, match, after] = label ? [label, '', ''] : splitMatch(skill.name, highlights);

    return (
        <ListItem
            data-skill={skill.id}
            data-group={group}
            icon={skillIcons[skill.id]}
            note={skill.note}
            title={(
                <>
                    {before}
                    {match && <Mark>{match}</Mark>}
                    {after}
                </>
            )}
            aside={<LevelMeter value={skill.level} label={skill.levelLabel} />}
            meta={skill.yearsLabel}
        />
    );
}
