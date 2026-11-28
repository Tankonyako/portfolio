import type { SkillCategoryData } from './types';

export const skillCategories = [
    {
        id: 'languages',
        aliases: 'языки мови язык мова lang programming программирование програмування',
        skills: [
            {
                id: 'javascript',
                years: 7,
                level: 5,
                aliases: 'js джаваскрипт яваскрипт жс джс ecmascript es6 джаваскріпт',
            },
            {
                id: 'php',
                years: 7,
                level: 5,
                aliases: 'пхп php8 піейчпі',
            },
            {
                id: 'typescript',
                years: 4,
                level: 5,
                aliases: 'ts тайпскрипт тайпскріпт тс',
            },
            {
                id: 'java',
                years: 5,
                level: 4,
                aliases: 'джава ява jvm',
            },
            {
                id: 'csharp',
                years: 4,
                level: 4,
                aliases: 'csharp сишарп сішарп сі шарп си шарп шарп cs',
            },
            {
                id: 'lua',
                years: 3,
                level: 4,
                aliases: 'луа',
            },
            {
                id: 'python',
                years: 3,
                level: 3,
                aliases: 'py пайтон питон пітон',
            },
        ],
    },
    {
        id: 'backend',
        aliases: 'бекенд бэкенд бек бэк backend сервер server',
        skills: [
            {
                id: 'nodejs',
                years: 7,
                level: 5,
                aliases: 'node nodejs нода нод ноджс',
            },
            {
                id: 'restApi',
                years: 7,
                level: 5,
                aliases: 'rest api апи апі рест http',
            },
            {
                id: 'laravel',
                years: 4,
                level: 5,
                aliases: 'ларавел ларавель',
            },
            {
                id: 'payments',
                years: 4,
                level: 5,
                aliases: 'payment оплата оплаты оплати платежи платежі платіжки эквайринг еквайринг касса каса stripe страйп monobank монобанк монобанка liqpay лікпей ликпей приватбанк wayforpay binance бінанс бинанс whitepay crypto крипта криптовалюта',
            },
            {
                id: 'websockets',
                years: 4,
                level: 4,
                aliases: 'ws websocket сокеты сокети вебсокет вебсокеты вебсокети realtime реалтайм реалтайм socketio',
            },
            {
                id: 'scraping',
                years: 4,
                level: 4,
                aliases: 'scraping scraper parser парсер парсинг парсери парсеры скрапинг скрейпінг скрапер crawler краулер',
            },
            {
                id: 'browserAutomation',
                years: 4,
                level: 4,
                aliases: 'automation автоматизация автоматизація браузер боты боти bots бот',
            },
            {
                id: 'microservices',
                years: 3,
                level: 4,
                aliases: 'microservice микросервисы мікросервіси микросервис',
            },
            {
                id: 'nestjs',
                years: 2.5,
                level: 4,
                aliases: 'nest nestjs нест нестджс',
            },
            {
                id: 'bun',
                years: 2,
                level: 4,
                aliases: 'бан бун',
            },
            {
                id: 'reactphp',
                years: 2,
                level: 4,
                aliases: 'реактпхп async php',
            },
            {
                id: 'orm',
                years: 2,
                level: 4,
                aliases: 'orm typeorm prisma призма орм',
            },
            {
                id: 'fastapi',
                years: 2,
                level: 3,
                aliases: 'fastapi фастапи фастапі',
            },
            {
                id: 'dotnet',
                years: 3,
                level: 3,
                aliases: 'dotnet дотнет net',
            },
            {
                id: 'springBoot',
                years: 1,
                level: 3,
                aliases: 'spring springboot спринг',
            },
        ],
    },
    {
        id: 'frontend',
        aliases: 'фронтенд фронт front ui интерфейс інтерфейс',
        skills: [
            {
                id: 'htmlCss',
                years: 7,
                level: 5,
                aliases: 'html css jquery верстка верстання хтмл цсс джквери жквери html5 css3',
            },
            {
                id: 'react',
                years: 5,
                level: 5,
                aliases: 'реакт reactjs',
            },
            {
                id: 'nextjs',
                years: 5,
                level: 5,
                aliases: 'next nextjs некст некстджс',
            },
            {
                id: 'tailwind',
                years: 4,
                level: 5,
                aliases: 'tailwind тейлвинд тейлвінд tw',
            },
            {
                id: 'zustand',
                years: 2,
                level: 5,
                aliases: 'зустанд state стейт store',
            },
            {
                id: 'seo',
                years: 2,
                level: 4,
                aliases: 'seo сео cwv vitals оптимизация оптимізація lighthouse',
            },
            {
                id: 'vue',
                years: 2,
                level: 3,
                aliases: 'vue vuejs вью вьюджс',
            },
        ],
    },
    {
        id: 'data',
        aliases: 'данные дані базы бази бд db database databases',
        skills: [
            {
                id: 'mysql',
                years: 7,
                level: 5,
                aliases: 'mysql sql бд db database база базы бази данных даних мускул mariadb',
            },
            {
                id: 'redis',
                years: 4,
                level: 4,
                aliases: 'редис кеш кэш cache',
            },
            {
                id: 'postgresql',
                years: 4,
                level: 4,
                aliases: 'postgres postgre pg постгрес постгре sql бд db database база',
            },
            {
                id: 'clickhouse',
                years: 1,
                level: 4,
                aliases: 'clickhouse клікхаус кликхаус analytics аналитика аналітика olap',
            },
            {
                id: 'protobuf',
                years: 2,
                level: 3,
                aliases: 'protocol buffers протобаф протобуф grpc',
            },
        ],
    },
    {
        id: 'devops',
        aliases: 'девопс devops деплой cloud облако хмара инфраструктура інфраструктура',
        skills: [
            {
                id: 'git',
                years: 7,
                level: 5,
                aliases: 'гит гіт github gitlab',
            },
            {
                id: 'linux',
                years: 7,
                level: 4,
                aliases: 'linux линукс лінукс сервер сервера сервери серверы ubuntu debian vps',
            },
            {
                id: 'docker',
                years: 4,
                level: 4,
                aliases: 'докер контейнер контейнеры контейнери containers compose',
            },
            {
                id: 'nginx',
                years: 4,
                level: 4,
                aliases: 'nginx нджинкс энджинкс енджинкс cron крон phpfpm',
            },
            {
                id: 'vercel',
                years: 2,
                level: 4,
                aliases: 'версел верцел',
            },
            {
                id: 'githubActions',
                years: 3,
                level: 3,
                aliases: 'ci cd cicd деплой deploy actions гитхаб гітхаб',
            },
            {
                id: 'aws',
                years: 1.5,
                level: 3,
                aliases: 'амазон amazon cloud облако хмара s3 ec2',
            },
        ],
    },
    {
        id: 'networking',
        aliases: 'сети сеть мережі мережа network',
        skills: [
            {
                id: 'proxies',
                years: 4,
                level: 5,
                aliases: 'proxy proxies прокси проксі socks socks5 сокс',
            },
            {
                id: 'tcpIp',
                years: 4,
                level: 4,
                aliases: 'tcp ip udp сети сеть мережі мережа network networking',
            },
            {
                id: 'reverseEngineering',
                years: 4,
                level: 4,
                aliases: 'reverse реверс инжиниринг інжиніринг wireshark mitm',
            },
        ],
    },
    {
        id: 'ai',
        aliases: 'ии ші нейросети нейромережі ai ml',
        skills: [
            {
                id: 'aiAgents',
                years: 2,
                level: 5,
                aliases: 'ai ии ші агенты агенти agents claude клод codex кодекс opencode antigravity',
            },
            {
                id: 'llmApis',
                years: 3,
                level: 4,
                aliases: 'openai gpt chatgpt чатгпт llm нейросеть нейромережа',
            },
            {
                id: 'mcp',
                years: 1,
                level: 3,
                aliases: 'model context protocol мсп мцп',
            },
            {
                id: 'localModels',
                years: 2,
                level: 4,
                aliases: 'ollama оллама comfyui комфи комфі stable diffusion local models локальные локальні модели моделі lora llama',
            },
        ],
    },
    {
        id: 'testing',
        aliases: 'тесты тести тестирование тестування qa test',
        skills: [
            {
                id: 'e2eTesting',
                years: 4,
                level: 4,
                aliases: 'e2e тесты тести тестирование тестування qa автотесты автотести playwright puppeteer selenium',
            },
            {
                id: 'unitTesting',
                years: 4,
                level: 4,
                aliases: 'unit юнит юніт тесты тести phpunit junit',
            },
        ],
    },
    {
        id: 'gamedev',
        aliases: 'геймдев игры ігри games gamedev 3d 3д',
        skills: [
            {
                id: 'gmod',
                years: 4,
                level: 4,
                aliases: 'gmod гмод garrysmod source сорс гаррис мод геррис',
            },
            {
                id: 'unity',
                years: 2,
                level: 3,
                aliases: 'юнити юніті блендер 3d 3д',
            },
            {
                id: 'source2',
                years: 2,
                level: 3,
                aliases: 'sbox s&box cs2 кс2 кс counter strike контра сорс2',
            },
        ],
    },
] as const satisfies readonly SkillCategoryData[];

export type SkillCategoryId = (typeof skillCategories)[number]['id'];
export type SkillId = (typeof skillCategories)[number]['skills'][number]['id'];
