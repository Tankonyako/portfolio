import type { ComponentType, SVGProps } from 'react';
import JavascriptIcon from '@public/icons/skills/javascript.svg';
import PhpIcon from '@public/icons/skills/php.svg';
import TypescriptIcon from '@public/icons/skills/typescript.svg';
import JavaIcon from '@public/icons/skills/java.svg';
import CsharpIcon from '@public/icons/skills/csharp.svg';
import LuaIcon from '@public/icons/skills/lua.svg';
import PythonIcon from '@public/icons/skills/python.svg';
import NodejsIcon from '@public/icons/skills/nodejs.svg';
import RestApiIcon from '@public/icons/skills/rest-api.svg';
import LaravelIcon from '@public/icons/skills/laravel.svg';
import PaymentsIcon from '@public/icons/skills/payments.svg';
import WebsocketsIcon from '@public/icons/skills/websockets.svg';
import ScrapingIcon from '@public/icons/skills/scraping.svg';
import BrowserAutomationIcon from '@public/icons/skills/browser-automation.svg';
import MicroservicesIcon from '@public/icons/skills/microservices.svg';
import NestjsIcon from '@public/icons/skills/nestjs.svg';
import BunIcon from '@public/icons/skills/bun.svg';
import ReactphpIcon from '@public/icons/skills/reactphp.svg';
import OrmIcon from '@public/icons/skills/orm.svg';
import FastapiIcon from '@public/icons/skills/fastapi.svg';
import DotnetIcon from '@public/icons/skills/dotnet.svg';
import SpringBootIcon from '@public/icons/skills/spring-boot.svg';
import HtmlCssIcon from '@public/icons/skills/html-css.svg';
import ReactIcon from '@public/icons/skills/react.svg';
import NextjsIcon from '@public/icons/skills/nextjs.svg';
import TailwindIcon from '@public/icons/skills/tailwind.svg';
import ZustandIcon from '@public/icons/skills/zustand.svg';
import SeoIcon from '@public/icons/skills/seo.svg';
import VueIcon from '@public/icons/skills/vue.svg';
import MysqlIcon from '@public/icons/skills/mysql.svg';
import RedisIcon from '@public/icons/skills/redis.svg';
import PostgresqlIcon from '@public/icons/skills/postgresql.svg';
import ClickhouseIcon from '@public/icons/skills/clickhouse.svg';
import ProtobufIcon from '@public/icons/skills/protobuf.svg';
import GitIcon from '@public/icons/skills/git.svg';
import LinuxIcon from '@public/icons/skills/linux.svg';
import DockerIcon from '@public/icons/skills/docker.svg';
import NginxIcon from '@public/icons/skills/nginx.svg';
import VercelIcon from '@public/icons/skills/vercel.svg';
import GithubActionsIcon from '@public/icons/skills/github-actions.svg';
import AwsIcon from '@public/icons/skills/aws.svg';
import ProxiesIcon from '@public/icons/skills/proxies.svg';
import TcpIpIcon from '@public/icons/skills/tcp-ip.svg';
import ReverseEngineeringIcon from '@public/icons/skills/reverse-engineering.svg';
import AiAgentsIcon from '@public/icons/skills/ai-agents.svg';
import LlmApisIcon from '@public/icons/skills/llm-apis.svg';
import McpIcon from '@public/icons/skills/mcp.svg';
import LocalModelsIcon from '@public/icons/skills/local-models.svg';
import E2eTestingIcon from '@public/icons/skills/e2e-testing.svg';
import UnitTestingIcon from '@public/icons/skills/unit-testing.svg';
import GmodIcon from '@public/icons/skills/gmod.svg';
import UnityIcon from '@public/icons/skills/unity.svg';
import Source2Icon from '@public/icons/skills/source2.svg';
import type { SkillId } from './skills';

export const skillIcons: Record<SkillId, ComponentType<SVGProps<SVGSVGElement>>> = {
    javascript: JavascriptIcon,
    php: PhpIcon,
    typescript: TypescriptIcon,
    java: JavaIcon,
    csharp: CsharpIcon,
    lua: LuaIcon,
    python: PythonIcon,
    nodejs: NodejsIcon,
    restApi: RestApiIcon,
    laravel: LaravelIcon,
    payments: PaymentsIcon,
    websockets: WebsocketsIcon,
    scraping: ScrapingIcon,
    browserAutomation: BrowserAutomationIcon,
    microservices: MicroservicesIcon,
    nestjs: NestjsIcon,
    bun: BunIcon,
    reactphp: ReactphpIcon,
    orm: OrmIcon,
    fastapi: FastapiIcon,
    dotnet: DotnetIcon,
    springBoot: SpringBootIcon,
    htmlCss: HtmlCssIcon,
    react: ReactIcon,
    nextjs: NextjsIcon,
    tailwind: TailwindIcon,
    zustand: ZustandIcon,
    seo: SeoIcon,
    vue: VueIcon,
    mysql: MysqlIcon,
    redis: RedisIcon,
    postgresql: PostgresqlIcon,
    clickhouse: ClickhouseIcon,
    protobuf: ProtobufIcon,
    git: GitIcon,
    linux: LinuxIcon,
    docker: DockerIcon,
    nginx: NginxIcon,
    vercel: VercelIcon,
    githubActions: GithubActionsIcon,
    aws: AwsIcon,
    proxies: ProxiesIcon,
    tcpIp: TcpIpIcon,
    reverseEngineering: ReverseEngineeringIcon,
    aiAgents: AiAgentsIcon,
    llmApis: LlmApisIcon,
    mcp: McpIcon,
    localModels: LocalModelsIcon,
    e2eTesting: E2eTestingIcon,
    unitTesting: UnitTestingIcon,
    gmod: GmodIcon,
    unity: UnityIcon,
    source2: Source2Icon,
};
