export type TransitionKind = 'search' | 'sort' | 'toggle';

export type LayoutSnapshot = {
    cards: Map<string, DOMRect>;
    items: Map<string, DOMRect>;
};

const EASE = 'cubic-bezier(.2,.9,.25,1)';
const CHROMA = 'drop-shadow(-4px 0 #FF3D7F) drop-shadow(4px 0 #3DE1FF)';

function rects(root: HTMLElement, attribute: string): Map<string, DOMRect>
{
    const result = new Map<string, DOMRect>();

    root.querySelectorAll<HTMLElement>(`[${attribute}]`).forEach((element) =>
    {
        result.set(element.getAttribute(attribute)!, element.getBoundingClientRect());
    });

    return result;
}

export function snapshot(root: HTMLElement): LayoutSnapshot
{
    return { cards: rects(root, 'data-card'), items: rects(root, 'data-skill') };
}

function animateCards(root: HTMLElement, before: LayoutSnapshot): Map<string, [number, number]>
{
    const offsets = new Map<string, [number, number]>();
    let entering = 0;

    root.querySelectorAll<HTMLElement>('[data-card]').forEach((card) =>
    {
        const key = card.dataset.card!;
        const now = card.getBoundingClientRect();
        const was = before.cards.get(key);

        if (!was)
        {
            card.animate(
                [
                    {
                        clipPath: 'inset(0 0 100% 0)',
                        opacity: 0,
                        transform: 'translateY(-12px)',
                        filter: CHROMA,
                    },
                    {
                        clipPath: 'inset(0 0 40% 0)',
                        opacity: 1,
                        offset: 0.45,
                        filter: CHROMA,
                    },
                    {
                        clipPath: 'inset(0 0 0 0)',
                        opacity: 1,
                        transform: 'none',
                        filter: 'none',
                    },
                ],
                {
                    duration: 560,
                    delay: entering++ * 70,
                    easing: EASE,
                    fill: 'backwards',
                },
            );

            return;
        }

        const dx = was.left - now.left;
        const dy = was.top - now.top;

        offsets.set(key, [dx, dy]);

        if (dx || dy)
        {
            card.animate(
                [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
                { duration: 600, easing: EASE },
            );
        }
    });

    return offsets;
}

function animateItems(
    root: HTMLElement,
    before: LayoutSnapshot,
    cardOffsets: Map<string, [number, number]>,
    flash: boolean,
): void
{
    let entering = 0;
    let flashed = 0;

    root.querySelectorAll<HTMLElement>('[data-skill]').forEach((item) =>
    {
        const key = item.dataset.skill!;
        const was = before.items.get(key);

        if (was)
        {
            const now = item.getBoundingClientRect();
            const [cardX, cardY] = cardOffsets.get(item.dataset.group!) ?? [0, 0];
            const dx = was.left - now.left - cardX;
            const dy = was.top - now.top - cardY;

            if (Math.abs(dx) + Math.abs(dy) > 0.5)
            {
                item.animate(
                    [
                        { transform: `translate(${dx}px, ${dy}px) skewX(-10deg)`, filter: CHROMA },
                        { transform: `translate(${dx * 0.08}px, ${dy * 0.08}px) skewX(4deg)`, offset: 0.7, filter: CHROMA },
                        { transform: 'none', filter: 'none' },
                    ],
                    { duration: 620, easing: EASE },
                );
            }
        }
        else
        {
            item.animate(
                [
                    { opacity: 0, transform: 'translateX(-28px) skewX(-14deg)', filter: `blur(3px) ${CHROMA}` },
                    {
                        opacity: 1,
                        transform: 'translateX(5px) skewX(5deg)',
                        offset: 0.7,
                        filter: CHROMA,
                    },
                    { opacity: 1, transform: 'none', filter: 'none' },
                ],
                {
                    duration: 460,
                    delay: Math.min(entering++ * 30, 600),
                    easing: 'ease-out',
                    fill: 'backwards',
                },
            );
        }

        if (flash)
        {
            item.animate(
                [
                    { backgroundColor: 'rgba(140,255,158,.32)', boxShadow: 'inset 3px 0 0 #8CFF9E' },
                    { backgroundColor: 'rgba(140,255,158,0)', boxShadow: 'inset 3px 0 0 rgba(140,255,158,0)' },
                ],
                {
                    duration: 700,
                    delay: Math.min(flashed++ * 28, 500),
                    easing: 'ease-out',
                    fill: 'backwards',
                },
            );
        }
    });
}

function animateGrid(grid: HTMLElement, beam: HTMLElement, shake: boolean): void
{
    const height = grid.getBoundingClientRect().height;

    beam.animate(
        [
            { transform: 'translateY(0)', opacity: 1 },
            { transform: `translateY(${height}px)`, opacity: 0.15 },
        ],
        { duration: Math.min(900, 300 + height / 3), easing: 'cubic-bezier(.4,0,.2,1)' },
    );

    if (shake)
    {
        grid.animate(
            [
                { transform: 'none' },
                { transform: 'translateX(-5px)', filter: CHROMA, offset: 0.25 },
                { transform: 'translateX(4px)', offset: 0.5 },
                { transform: 'translateX(-2px)', offset: 0.75 },
                { transform: 'none', filter: 'none' },
            ],
            { duration: 240 },
        );
    }
}

export function playTransition(
    grid: HTMLElement,
    beam: HTMLElement,
    before: LayoutSnapshot,
    kind: TransitionKind,
    hasQuery: boolean,
): void
{
    const cardOffsets = animateCards(grid, before);
    const isSearch = kind === 'search';

    animateItems(grid, before, cardOffsets, isSearch && hasQuery);
    animateGrid(grid, beam, isSearch);
}
