'use client'

import { useEffect, useState } from 'react'
import {
  IconArrow,
  IconCircle,
  IconDownload,
  IconGauge,
  IconGrid,
  IconLong,
  IconMoon,
  IconShield,
  IconSparkles,
  IconSquare,
  IconSun,
  IconText,
} from '@/components/Icons'
import Logo from '@/components/Logo'
import { SITE_URL, absUrl } from '@/lib/site'

/* -------------------------------------------------------------------------
   Mintlify 设计规范落地（DESIGN-mintlify.md）
   天空渐变营销 Hero + 薄荷绿点睛 + 3 栏产品 mockup +
   开发者文档级密度（Inter / Geist Mono、12px 卡片、1.50 行距）。
   深浅色主题共用 html.dark，与 /editor/ 同步切换。
   ------------------------------------------------------------------------- */

const INTER = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif"
const MONO = "'Geist Mono', 'SF Mono', Menlo, Consolas, monospace"

const FEATURES = [
  {
    icon: <IconGrid className="h-5 w-5" />,
    title: '海量布局模板',
    desc: '1~30 张图片智能布局，250+ 种专业模板一键套用，拖动分割线还能自由调整格子大小。',
    code: '258 种模板',
  },
  {
    icon: <IconLong className="h-5 w-5" />,
    title: '长图拼接',
    desc: '聊天记录、网页截图一键拼成长图，支持横竖双向，拖拽即可调整拼接顺序。',
    code: '横竖双向',
  },
  {
    icon: <IconText className="h-5 w-5" />,
    title: '自由标注',
    desc: '文字、箭头、方框、圆圈随意添加，拖动即移动，手柄缩放，双击改字，颜色粗细随手调。',
    code: '4 种标注',
  },
  {
    icon: <IconGauge className="h-5 w-5" />,
    title: '精细样式控制',
    desc: '画布比例、间距、圆角、边距、背景纯色渐变、图片描边与阴影，全部实时预览。',
    code: '实时预览',
  },
  {
    icon: <IconDownload className="h-5 w-5" />,
    title: '高清无水印导出',
    desc: 'PNG / JPG / WebP 任选，支持 1x~3x 与 4K 超清导出，画质与体积自由平衡。',
    code: '4K 无水印',
  },
  {
    icon: <IconShield className="h-5 w-5" />,
    title: '绝对隐私',
    desc: '全部处理在你自己的浏览器里完成，图片从不上传服务器，不存储、不留痕。',
    code: '0 上传',
  },
]

const STEPS = [
  { n: '01', title: '选择布局', desc: '从几十种模板中挑选，或上传多张图片让系统自动匹配合适布局。' },
  { n: '02', title: '上传调整', desc: '拖拽上传与交换，滚轮缩放图片，Alt 拖动精细构图，还能加标注。' },
  { n: '03', title: '导出保存', desc: '调整样式参数，选择格式、分辨率与画质，一键下载高清拼图。' },
]

const SCENES = [
  { no: '01', title: '社交媒体', desc: '小红书封面、朋友圈九宫格、Instagram 故事，让内容更吸睛。' },
  { no: '02', title: '电商与作品集', desc: '商品多角度对比图、设计作品集排版，专业效果一步到位。' },
  { no: '03', title: '生活记录', desc: '旅行合辑、成长记录、宠物日常，把美好瞬间拼成一幅画。' },
  { no: '04', title: '教育培训', desc: '步骤分解、错题整理、课件配图，清晰直观便于讲解。' },
]

const FAQS = [
  {
    q: '我的图片会被上传到服务器吗？',
    a: '不会。所有图片处理都在你的浏览器本地完成，图片不会离开你的设备，我们也不存储任何图片数据。',
  },
  {
    q: '支持哪些图片格式？',
    a: '上传支持 JPG、PNG、WebP、GIF 等常见格式；导出支持 PNG、JPG、WebP，其中 PNG 与 WebP 支持透明背景（导出面板勾选「透明背景」即可）。',
  },
  {
    q: '最多可以拼多少张图？',
    a: '布局模式最多支持 30 张图片，提供数百种模板；长图拼接模式不限制拼接数量，可以拼出超长图。',
  },
  {
    q: '导出的图片清晰吗？',
    a: '支持 1x、2x、3x 以及 4K 超清导出，最高可达 3840px 长边，无水印，满足打印与商用需求。',
  },
  {
    q: '手机上可以用吗？',
    a: '可以。编辑器针对手机与平板做了适配，上传、拖拽排序、样式调整、导出在小屏上同样顺滑。',
  },
  {
    q: '真的完全免费吗？',
    a: '是的。无需注册登录，无使用次数限制，所有功能永久免费，也没有隐藏付费。',
  },
]

/** 首页结构化数据：WebPage + FAQPage（FAQ 助力搜索结果富摘要） */
const HOME_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': absUrl('/#webpage'),
      url: SITE_URL + '/',
      name: '免费在线拼图工具 - 自由布局与长图拼接 - 多元拼图',
      description:
        '多元拼图是一款免费在线拼图工具，支持 1~30 张网格布局与横竖长图拼接，可调间距、圆角、背景与标注，4K 高清无水印导出，图片不上传服务器。',
      inLanguage: 'zh-CN',
      isPartOf: { '@id': absUrl('/#website') },
      about: { '@id': absUrl('/#app') },
      primaryImageOfPage: { '@type': 'ImageObject', url: absUrl('/og-image.png') },
    },
    {
      '@type': 'FAQPage',
      '@id': absUrl('/#faq'),
      isPartOf: { '@id': absUrl('/#webpage') },
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

/* 令牌（亮色 / dark: 深色成对） */
const CONTAINER = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8'
const BTN_PRIMARY =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0a0a0a] px-5 py-2.5 text-[14px] font-medium leading-[1.3] text-white active:bg-[#1c1c1e] dark:bg-white dark:text-[#0a1317] dark:active:bg-[#dfe4e8]'
const BTN_GREEN =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#00d4a4] px-5 py-2.5 text-[14px] font-medium leading-[1.3] text-[#0a0a0a] active:bg-[#00b48a] dark:bg-[#19e0b0]'
const BTN_ON_DARK =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-[14px] font-medium leading-[1.3] text-[#0a0a0a]'
const BTN_SECONDARY =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#e5e5e5] bg-white/80 px-5 py-2.5 text-[14px] font-medium leading-[1.3] text-[#0a0a0a] dark:border-[#3a4148] dark:bg-[#141c21]/85 dark:text-[#f5f7f8] dark:active:bg-[#1c262c]'
const CARD_BASE =
  'rounded-lg border border-[#e5e5e5] bg-white dark:border-[#262c31] dark:bg-[#141c21]'
const CARD_FEATURE =
  'rounded-lg bg-[#f7f7f7] p-8 dark:bg-[#141c21] dark:ring-1 dark:ring-[#262c31]'
const CHECK = (
  <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-[#00d4a4] dark:text-[#19e0b0]" fill="none" aria-hidden="true">
    <path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const STATS = [
  { n: '30', label: 'IMAGES' },
  { n: '258', label: 'TEMPLATES' },
  { n: '4K', label: 'EXPORT' },
  { n: '0 KB', label: 'UPLOADED' },
]

const SIDEBAR_ITEMS = [
  { name: '均衡网格', active: true },
  { name: '黄金比例', active: false },
  { name: '主图聚焦', active: false },
  { name: '长图拼接', active: false },
]

const INSPECTOR_ROWS = [
  { key: 'gap', type: 'number', value: '12px' },
  { key: 'radius', type: 'number', value: '8px' },
  { key: 'padding', type: 'number', value: '24px' },
  { key: 'export', type: 'string', value: '2x PNG' },
]

const MOCK_TILES = [
  { span: 'col-span-2 row-span-2', bg: 'bg-[#c9dbe8] dark:bg-[#294658]', label: '01', active: true },
  { span: 'col-span-2', bg: 'bg-[#e8ded0] dark:bg-[#4a4035]', label: '02' },
  { span: '', bg: 'bg-[#f0f0f0] dark:bg-[#232c32]', label: '' },
  { span: '', bg: 'bg-[#b6cddc] dark:bg-[#2c4859]', label: '' },
  { span: 'col-span-2 row-span-2', bg: 'bg-[#d8e6de] dark:bg-[#2c4a41]', label: '03' },
  { span: '', bg: 'bg-[#efe8df] dark:bg-[#453c32]', label: '' },
  { span: '', bg: 'bg-[#c5d8e5] dark:bg-[#2a4355]', label: '' },
  { span: 'col-start-4 row-start-4', bg: 'bg-[#e5e5e5] dark:bg-[#232c32]', label: '' },
]

function ThemeToggle() {
  const [dark, setDark] = useState(false)
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), [])
  const toggle = () => {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('dypintu-theme', next ? 'dark' : 'light')
    setDark(next)
  }
  return (
    <button
      onClick={toggle}
      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e5e5e5] bg-white text-[#1c1c1e] dark:border-[#3a4148] dark:bg-[#141c21] dark:text-[#f5f7f8]"
      aria-label="切换深浅色主题"
      title="切换深浅色主题"
    >
      {dark ? <IconSun className="h-3.5 w-3.5" /> : <IconMoon className="h-3.5 w-3.5" />}
    </button>
  )
}

function SectionHead({ no, title, desc }: { no: string; title: string; desc?: string }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[#5a5a5c] dark:text-[#6b7885]" style={{ fontFamily: MONO }}>
        {no}
      </p>
      <h2 className="mt-2 text-[28px] font-semibold leading-[1.25] text-[#0a0a0a] dark:text-[#f5f7f8] sm:text-[36px] sm:leading-[1.2] sm:tracking-[-0.5px]">
        {title}
      </h2>
      {desc && <p className="mt-3 max-w-[62ch] text-[16px] font-normal leading-[1.5] text-[#5a5a5c] dark:text-[#8b98a5]">{desc}</p>}
    </div>
  )
}

/** hero-product-mockup：文档式三栏编辑器预览（sidebar / canvas / inspector） */
function ProductMockup() {
  return (
    <div className="mx-auto mt-12 max-w-[1080px] overflow-hidden rounded-lg border border-[#ededed] bg-white text-left shadow-[0_24px_48px_-8px_rgba(0,0,0,0.12)] dark:border-[#2b3339] dark:bg-[#10181d] dark:shadow-[0_24px_48px_-8px_rgba(0,0,0,0.55)]">
      {/* 窗口栏 */}
      <div className="flex h-10 items-center justify-between border-b border-[#ededed] bg-[#fafafa] px-4 dark:border-[#262c31] dark:bg-[#151e24]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-[#e5e5e5] bg-white dark:border-[#3a4148] dark:bg-[#1c2429]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#e5e5e5] bg-white dark:border-[#3a4148] dark:bg-[#1c2429]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#e5e5e5] bg-white dark:border-[#3a4148] dark:bg-[#1c2429]" />
          <span className="ml-3 text-[12px] font-medium text-[#888888] dark:text-[#6b7885]" style={{ fontFamily: MONO }}>
            dypintu / editor
          </span>
        </div>
        <span className="rounded-full bg-[#00d4a4] px-2 py-0.5 text-[12px] font-semibold text-[#0a0a0a] dark:bg-[#19e0b0]" style={{ fontFamily: MONO }}>
          LOCAL
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[200px_1fr_220px]">
        {/* 左 sidebar */}
        <div className="hidden border-r border-[#ededed] bg-[#fafafa] py-4 md:block dark:border-[#262c31] dark:bg-[#131b20]">
          <p className="px-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.5px] text-[#888888] dark:text-[#6b7885]" style={{ fontFamily: MONO }}>
            TEMPLATES
          </p>
          {SIDEBAR_ITEMS.map((item) => (
            <div
              key={item.name}
              className={`flex items-center justify-between px-4 py-2 text-[14px] ${
                item.active
                  ? 'rounded-sm bg-[#f7f7f7] font-medium text-[#0a0a0a] dark:bg-[#1c262c] dark:text-[#f5f7f8]'
                  : 'text-[#5a5a5c] dark:text-[#8b98a5]'
              }`}
            >
              <span>{item.name}</span>
              {item.active && <span className="h-1.5 w-1.5 rounded-full bg-[#00d4a4] dark:bg-[#19e0b0]" />}
            </div>
          ))}
          <p className="mt-6 px-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.5px] text-[#888888] dark:text-[#6b7885]" style={{ fontFamily: MONO }}>
            ANNOTATIONS
          </p>
          <div className="flex flex-wrap gap-1.5 px-4">
            {['文字', '箭头', '方框', '圆圈'].map((t) => (
              <span key={t} className="rounded-full border border-[#e5e5e5] bg-white px-2.5 py-1 text-[12px] text-[#5a5a5c] dark:border-[#2b3339] dark:bg-[#1c2429] dark:text-[#8b98a5]">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* 中画布 */}
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2 pb-3">
            <span className="text-[12px] font-medium text-[#5a5a5c] dark:text-[#8b98a5]" style={{ fontFamily: MONO }}>
              collage.config
            </span>
            <span className="text-[12px] text-[#888888] dark:text-[#6b7885]" style={{ fontFamily: MONO }}>
              4 : 3 · 258 layouts
            </span>
          </div>
          <div className="rounded-md border border-[#ededed] bg-[#fafafa] p-3 dark:border-[#262c31] dark:bg-[#0c1216]">
            <div className="grid aspect-[4/3] grid-cols-4 grid-rows-4 gap-1.5">
              {MOCK_TILES.map((t, i) => (
                <div
                  key={i}
                  className={`relative ${t.span} ${t.bg} ${
                    t.active ? 'ring-2 ring-[#00d4a4] dark:ring-[#19e0b0]' : 'border border-[#e5e5e5] dark:border-[#2b3339]'
                  }`}
                >
                  {t.label && (
                    <span className="absolute bottom-1.5 left-1.5 text-[11px] font-medium text-[#5a5a5c] dark:text-[#e4e6e9]" style={{ fontFamily: MONO }}>
                      {t.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-sm border border-[#e5e5e5] bg-[#f7f7f7] px-1.5 py-0.5 text-[13px] font-medium text-[#1c1c1e] dark:border-[#2b3339] dark:bg-[#1c2429] dark:text-[#e4e6e9]" style={{ fontFamily: MONO }}>
              gap: 12px
            </span>
            <span className="rounded-sm border border-[#e5e5e5] bg-[#f7f7f7] px-1.5 py-0.5 text-[13px] font-medium text-[#1c1c1e] dark:border-[#2b3339] dark:bg-[#1c2429] dark:text-[#e4e6e9]" style={{ fontFamily: MONO }}>
              radius: 8px
            </span>
            <span className="rounded-sm border border-[#e5e5e5] bg-[#f7f7f7] px-1.5 py-0.5 text-[13px] font-medium text-[#1c1c1e] dark:border-[#2b3339] dark:bg-[#1c2429] dark:text-[#e4e6e9]" style={{ fontFamily: MONO }}>
              uploaded: 0
            </span>
          </div>
        </div>

        {/* 右 inspector / TOC */}
        <div className="hidden border-l border-[#ededed] bg-[#fafafa] py-4 lg:block dark:border-[#262c31] dark:bg-[#131b20]">
          <p className="px-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.5px] text-[#888888] dark:text-[#6b7885]" style={{ fontFamily: MONO }}>
            INSPECTOR
          </p>
          {INSPECTOR_ROWS.map((r) => (
            <div key={r.key} className="mx-4 border-b border-[#ededed] py-4 last:border-b-0 dark:border-[#262c31]">
              <div className="flex items-baseline gap-2">
                <span className="text-[13px] font-medium text-[#1c1c1e] dark:text-[#e4e6e9]" style={{ fontFamily: MONO }}>
                  {r.key}
                </span>
                <span className="rounded-sm bg-[#f7f7f7] px-1.5 py-0.5 text-[13px] text-[#5a5a5c] dark:bg-[#1c2429] dark:text-[#8b98a5]" style={{ fontFamily: MONO }}>
                  {r.type}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[#5a5a5c] dark:text-[#8b98a5]" style={{ fontFamily: MONO }}>
                → {r.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#0a0a0a] antialiased dark:bg-[#0a1317] dark:text-[#f5f7f8]" style={{ fontFamily: INTER }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSONLD) }}
      />

      {/* promo-banner */}
      <div className="bg-[#0a0a0a] text-white dark:border-b dark:border-[#262c31] dark:bg-[#141c21]">
        <div className={`${CONTAINER} flex h-9 items-center justify-center gap-2 text-[13px] font-medium`}>
          <span className="h-1.5 w-1.5 rounded-full bg-[#00d4a4] dark:bg-[#19e0b0]" />
          <span>纯浏览器本地处理 · 无需登录 · 永久免费</span>
          <a href="/editor/" className="hidden items-center gap-1 text-[#7cebcb] sm:inline-flex">
            立即体验 <IconArrow className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Top Navigation (Marketing)：64px */}
      <header className="sticky top-0 z-30 border-b border-[#ededed] bg-white dark:border-[#262c31] dark:bg-[#0a1317]/95 dark:backdrop-blur">
        <div className={`${CONTAINER} flex h-16 items-center gap-6`}>
          <a href="/" className="flex shrink-0 items-center gap-2.5">
            <Logo className="h-7 w-7 shrink-0" />
            <span className="text-[16px] font-semibold tracking-[-0.3px] text-[#0a0a0a] dark:text-[#f5f7f8]">多元拼图</span>
          </a>
          <nav className="ml-4 hidden items-center gap-7 lg:flex">
            <a href="#features" className="text-[14px] font-medium text-[#3a3a3c] dark:text-[#a8b3bd]">功能</a>
            <a href="#steps" className="text-[14px] font-medium text-[#3a3a3c] dark:text-[#a8b3bd]">使用步骤</a>
            <a href="#scenes" className="text-[14px] font-medium text-[#3a3a3c] dark:text-[#a8b3bd]">应用场景</a>
            <a href="#faq" className="text-[14px] font-medium text-[#3a3a3c] dark:text-[#a8b3bd]">常见问题</a>
          </nav>
          <div className="ml-auto flex items-center gap-2.5">
            <ThemeToggle />
            <a href="/editor/" className={`${BTN_PRIMARY} !px-4 !py-2`}>免费创作</a>
          </div>
        </div>
      </header>

      {/* hero-band-sky：渐变背景 + 居中大标题 + hero-product-mockup */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#87a8c8_0%,#f5e9d8_100%)] dark:bg-[linear-gradient(180deg,#0c1a26_0%,#172c35_55%,#1f2c2b_100%)]">
        <div className={`${CONTAINER} relative px-5 pb-20 pt-24 sm:pt-[120px]`}>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-[12px] font-medium text-white dark:border-white/20 dark:bg-white/10">
              <IconShield className="h-3.5 w-3.5" />
              LOCAL ONLY · 无需登录 · 无水印
            </span>
            <h1 className="mx-auto mt-6 max-w-[16ch] text-[36px] font-semibold leading-[1.05] tracking-[-1px] text-white sm:text-[44px] md:text-[56px] lg:text-[72px] lg:tracking-[-2px]">
              免费在线拼图
              <br />
              与长图拼接工具
            </h1>
            <p className="mx-auto mt-6 max-w-[62ch] text-[16px] font-normal leading-[1.5] text-white/95 sm:text-[18px]">
              布局拼图、长图拼接、画布标注三合一。几十种模板、拖拽即换、滚轮缩放，还能自由添加文字、箭头、方框与圆圈，全部在浏览器本地完成，4K 高清导出不打折。
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href="/editor/" className={BTN_GREEN}>
                <IconSparkles className="h-4 w-4" />
                立即免费创作
              </a>
              <a href="#features" className={BTN_SECONDARY}>
                看看能做什么
              </a>
            </div>
            <p className="mt-3 text-[12px] font-medium text-[#3a3a3c] dark:text-[#c7d2d9]">打开即用，用完即走，不留任何痕迹</p>
          </div>

          <ProductMockup />
        </div>
      </section>

      {/* logo-wall / 数据信任行 */}
      <section className="border-b border-[#ededed] bg-white dark:border-[#262c31] dark:bg-[#0a1317]">
        <div className={`${CONTAINER} grid grid-cols-2 divide-x divide-y divide-[#ededed] dark:divide-[#262c31] sm:grid-cols-4 sm:divide-y-0`}>
          {STATS.map((s) => (
            <div key={s.label} className="px-5 py-5 text-center">
              <span className="block text-[22px] font-semibold leading-[1.3] text-[#0a0a0a] dark:text-[#f5f7f8]" style={{ fontFamily: MONO }}>
                {s.n}
              </span>
              <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.5px] text-[#888888] dark:text-[#6b7885]" style={{ fontFamily: MONO }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Features：card-feature 3-up + 薄荷绿勾选 */}
      <section id="features" className={`${CONTAINER} scroll-mt-20 py-24`}>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHead no="01 / CAPABILITIES" title="一套工具，全部搞定" />
          <p className="text-[14px] font-normal leading-[1.5] text-[#5a5a5c] dark:text-[#8b98a5]">从排版到标注再到导出，每个环节都在本地实时完成。</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article key={f.title} className={CARD_FEATURE}>
              <div className="flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-md border border-[#e5e5e5] bg-white text-[#0a0a0a] dark:border-[#2b3339] dark:bg-[#1c2429] dark:text-[#f5f7f8]">
                  {f.icon}
                </span>
                {CHECK}
              </div>
              <h3 className="mt-6 text-[18px] font-semibold leading-[1.4] text-[#0a0a0a] dark:text-[#f5f7f8]">{f.title}</h3>
              <p className="mt-2 text-[14px] font-normal leading-[1.5] text-[#5a5a5c] dark:text-[#8b98a5]">{f.desc}</p>
              <div className="mt-6">
                <span className="rounded-sm border border-[#e5e5e5] bg-white px-2 py-0.5 text-[12px] font-medium text-[#1c1c1e] dark:border-[#2b3339] dark:bg-[#1c2429] dark:text-[#e4e6e9]">
                  {f.code}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* hero-band-dark：深青绿渐变 + 三步流程 */}
      <section id="steps" className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(135deg,#1a3d4a_0%,#2d5a4f_100%)] dark:bg-[linear-gradient(135deg,#122b34_0%,#1d3f37_100%)]">
        <div className={`${CONTAINER} grid gap-12 py-24 lg:grid-cols-2 lg:items-center`}>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[#7cebcb]" style={{ fontFamily: MONO }}>
              02 / WORKFLOW
            </p>
            <h2 className="mt-3 text-[36px] font-semibold leading-[1.1] tracking-[-1px] text-white sm:text-[48px] sm:tracking-[-1.5px]">
              三步做出一张好拼图
            </h2>
            <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.5] text-[#b3b3b3]">
              不需要安装、不需要注册，从选模板到导出高清图，整个流程都在一个页面里完成。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="/editor/" className={BTN_ON_DARK}>开始创作</a>
              <span className="flex items-center gap-2 text-[13px] font-medium text-[#7cebcb]" style={{ fontFamily: MONO }}>
                <span className="h-1.5 w-1.5 rounded-full bg-[#00d4a4]" />
                0 KB UPLOADED
              </span>
            </div>
          </div>
          <div className="divide-y divide-white/15 border-y border-white/15">
            {STEPS.map((s) => (
              <div key={s.n} className="flex gap-5 py-6">
                <span className="text-[13px] font-semibold text-[#7cebcb]" style={{ fontFamily: MONO }}>
                  {s.n}
                </span>
                <div>
                  <h3 className="text-[18px] font-semibold leading-[1.4] text-white">{s.title}</h3>
                  <p className="mt-1 text-[14px] leading-[1.5] text-[#b3b3b3]">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 应用场景：feature-comparison-table 风格密集行 */}
      <section id="scenes" className={`${CONTAINER} scroll-mt-20 py-24`}>
        <SectionHead no="03 / USE CASES" title="这些场景，它都能搞定" />
        <div className="mt-8 overflow-hidden rounded-md border border-[#e5e5e5] bg-white dark:border-[#262c31] dark:bg-[#141c21]">
          {SCENES.map((s) => (
            <div
              key={s.no}
              className="grid gap-2 border-b border-[#ededed] px-5 py-4 last:border-b-0 dark:border-[#262c31] sm:grid-cols-[48px_200px_1fr] sm:items-center sm:gap-4 sm:px-5"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[#888888] dark:text-[#6b7885]" style={{ fontFamily: MONO }}>
                {s.no}
              </span>
              <h3 className="text-[16px] font-medium leading-[1.5] text-[#0a0a0a] dark:text-[#f5f7f8]">{s.title}</h3>
              <p className="text-[14px] leading-[1.5] text-[#5a5a5c] dark:text-[#8b98a5]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* testimonial-card-feature：橙色情绪卡，打破色彩节奏 */}
      <section id="privacy" className={`${CONTAINER} scroll-mt-20 pb-24`}>
        <div className="grid gap-8 rounded-lg bg-[#028567] p-8 text-white sm:p-12 lg:grid-cols-[1fr_260px] lg:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.5px] text-white/80" style={{ fontFamily: MONO }}>
              04 / LOCAL PROCESSING
            </p>
            <blockquote className="mt-4 text-[22px] font-semibold leading-[1.3] text-white sm:text-[28px]">
              你的照片，从未离开你的设备。
            </blockquote>
            <p className="mt-4 max-w-[62ch] text-[14px] leading-[1.5] text-white/90">
              我们不做上传，不做存储，也没有账号体系。所有拼接、渲染、导出都在你的浏览器里完成，关掉页面，一切归零。把隐私交还给你自己。
            </p>
            <div className="mt-6">
              <a href="/editor/" className={BTN_ON_DARK}>开始创作</a>
            </div>
          </div>
          <div className="rounded-lg border border-white/25 bg-white/10 p-6 text-center">
            <span className="block text-[48px] font-semibold leading-[1.1] tracking-[-1.5px] text-white" style={{ fontFamily: MONO }}>
              0 KB
            </span>
            <span className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.5px] text-white/85" style={{ fontFamily: MONO }}>
              DATA UPLOADED
            </span>
          </div>
        </div>
      </section>

      {/* FAQ：faq-accordion-item */}
      <section id="faq" className="scroll-mt-20 border-y border-[#ededed] bg-[#fafafa] dark:border-[#262c31] dark:bg-[#0e1519]">
        <div className={`${CONTAINER} py-24`}>
          <SectionHead no="05 / FAQ" title="常见问题" />
          <div className="mt-8 grid gap-3 lg:grid-cols-2">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-md border border-[#ededed] bg-white p-6 dark:border-[#262c31] dark:bg-[#141c21]">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <span className="text-[18px] font-semibold leading-[1.4] text-[#0a0a0a] dark:text-[#f5f7f8]">{f.q}</span>
                  <span className="mt-1 shrink-0 text-[16px] text-[#5a5a5c] dark:text-[#8b98a5] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[16px] font-normal leading-[1.5] text-[#5a5a5c] dark:text-[#8b98a5]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 收尾 CTA */}
      <section className={`${CONTAINER} py-24`}>
        <div className={`${CARD_BASE} flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center`}>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00d4a4] px-2 py-0.5 text-[13px] font-semibold text-[#0a0a0a] dark:bg-[#19e0b0]">
              免费 · 无限制
            </span>
            <h2 className="mt-4 text-[36px] font-semibold leading-[1.1] tracking-[-1px] text-[#0a0a0a] dark:text-[#f5f7f8] sm:text-[48px]">
              现在就去拼一张
            </h2>
            <p className="mt-3 text-[16px] leading-[1.5] text-[#5a5a5c] dark:text-[#8b98a5]">免费、无限制、无需注册，打开就能用。</p>
          </div>
          <a href="/editor/" className={`${BTN_PRIMARY} !px-6 !py-3`}>
            <IconSparkles className="h-4 w-4" />
            进入拼图编辑器
          </a>
        </div>
      </section>

      {/* footer-region：5 列 */}
      <footer className="border-t border-[#e5e5e5] bg-white dark:border-[#262c31] dark:bg-[#0a1317]">
        <div className={`${CONTAINER} py-16`}>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
            <div>
              <a href="/" className="flex items-center gap-2.5">
                <Logo className="h-7 w-7 shrink-0" />
                <span className="text-[16px] font-semibold text-[#0a0a0a] dark:text-[#f5f7f8]">多元拼图</span>
              </a>
              <p className="mt-3 text-[14px] leading-[1.5] text-[#5a5a5c] dark:text-[#8b98a5]">免费、本地、无水印的在线拼图工具。</p>
            </div>
            {[
              {
                head: 'EXPLORE',
                links: [
                  { label: '布局模板', href: '#features' },
                  { label: '长图拼接', href: '#features' },
                  { label: '画布标注', href: '#features' },
                ],
              },
              {
                head: 'RESOURCES',
                links: [
                  { label: '免费创作', href: '/editor/' },
                  { label: '使用步骤', href: '#steps' },
                  { label: '应用场景', href: '#scenes' },
                ],
              },
              {
                head: 'SUPPORT',
                links: [
                  { label: '常见问题', href: '#faq' },
                  { label: '隐私说明', href: '#privacy' },
                  { label: '图片格式', href: '#faq' },
                ],
              },
              {
                head: 'COMPANY',
                links: [
                  { label: '关于多元拼图', href: '/' },
                  { label: '本地处理', href: '#privacy' },
                  { label: '完全免费', href: '#faq' },
                ],
              },
            ].map((col) => (
              <div key={col.head}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[#0a0a0a] dark:text-[#f5f7f8]" style={{ fontFamily: MONO }}>
                  {col.head}
                </h3>
                <ul className="mt-3 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-[14px] font-normal leading-[1.5] text-[#5a5a5c] dark:text-[#8b98a5] hover:text-[#0a0a0a] dark:hover:text-white">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 border-t border-[#e5e5e5] pt-6 text-[12px] font-medium text-[#888888] dark:border-[#262c31] dark:text-[#6b7885]">
            © {new Date().getFullYear()} 多元拼图 · 免费在线拼图工具 · 全部处理在浏览器本地完成
          </div>
        </div>
      </footer>
    </div>
  )
}
