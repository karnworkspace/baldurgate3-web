import { defineConfig } from 'vitepress'

const githubProjectRepo = 'baldurgate3-web'
const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === 'true'

export default defineConfig({
  lang: 'th-TH',
  title: 'BG3 คู่มือภาษาไทย',
  description: 'บทสรุป Baldur\'s Gate 3 ภาษาไทย สำหรับเปิดอ่านระหว่างเล่น',
  // Keep local dev at `/`, but build under the repo subpath on GitHub Pages.
  base: isGitHubPagesBuild ? `/${githubProjectRepo}/` : '/',
  cleanUrls: true,

  themeConfig: {
    siteTitle: '🎲 BG3 Guide',

    nav: [
      { text: 'หน้าแรก', link: '/' },
      { text: 'มือใหม่', link: '/beginner/' },
      { text: 'เควส', link: '/quests/act-1/' },
      { text: 'Build', link: '/builds/' },
    ],

    sidebar: [
      {
        text: '🌱 เริ่มต้น',
        collapsed: false,
        items: [
          { text: 'มือใหม่เริ่มตรงนี้', link: '/beginner/' },
          { text: 'คำศัพท์ที่ควรรู้', link: '/glossary/' },
        ],
      },
      {
        text: '📜 เควส Act 1',
        collapsed: false,
        items: [
          { text: '🗺️ Hub — Act 1', link: '/quests/act-1/' },
          { text: 'Dank Crypt (Withers)', link: '/quests/act-1/dank-crypt' },
          { text: 'Emerald Grove', link: '/quests/act-1/emerald-grove' },
          { text: 'Blighted Village', link: '/quests/act-1/blighted-village' },
          { text: 'Risen Road (Karlach)', link: '/quests/act-1/risen-road-karlach' },
          { text: "Waukeen's Rest", link: '/quests/act-1/waukeens-rest' },
          { text: 'Auntie Ethel', link: '/quests/act-1/auntie-ethel' },
          { text: 'Owlbear Cave', link: '/quests/act-1/owlbear-cave' },
          { text: 'Githyanki Patrol', link: '/quests/act-1/githyanki-patrol' },
          { text: 'Underdark', link: '/quests/act-1/underdark' },
          { text: 'Goblin Camp', link: '/quests/act-1/goblin-camp' },
          { text: 'ช่วย Halsin', link: '/quests/act-1/rescue-halsin' },
        ],
      },
      {
        text: '📜 เควส Act 2',
        collapsed: true,
        items: [
          { text: 'ภาพรวม Act 2', link: '/quests/act-2/' },
          { text: 'Last Light Inn', link: '/quests/act-2/last-light-inn' },
          { text: 'ตระกูล Thorm (Reithwin)', link: '/quests/act-2/thorm-family' },
          { text: 'Gauntlet of Shar & Nightsong', link: '/quests/act-2/gauntlet-of-shar' },
          { text: 'Moonrise Towers', link: '/quests/act-2/moonrise-towers' },
        ],
      },
      {
        text: '📜 เควส Act 3',
        collapsed: true,
        items: [
          { text: 'ภาพรวม Act 3', link: '/quests/act-3/' },
          { text: 'Rivington & Wyrm\'s Crossing', link: '/quests/act-3/rivington' },
          { text: 'Iron Throne (ระวังเวลา)', link: '/quests/act-3/iron-throne' },
          { text: 'House of Hope', link: '/quests/act-3/house-of-hope' },
          { text: 'ฉากจบ & Endings', link: '/quests/act-3/ending' },
        ],
      },
      {
        text: '🧑‍🤝‍🧑 Companion',
        collapsed: true,
        items: [{ text: 'ภาพรวม Companion', link: '/companions/' }],
      },
      {
        text: '⚔️ Build',
        collapsed: true,
        items: [{ text: 'Build เริ่มต้น', link: '/builds/' }],
      },
      {
        text: '🎁 ของสำคัญ / ไอเทม',
        collapsed: false,
        items: [
          { text: 'ภาพรวมไอเทม', link: '/items/' },
          { text: 'อาวุธ Act 1', link: '/items/act-1-weapons' },
          { text: 'เกราะ/เสริม Act 1', link: '/items/act-1-gear' },
          { text: 'ของเควส Act 1 (เอาไปทำอะไรต่อ)', link: '/items/act-1-quest-items' },
          { text: 'ไอเทม Act 2 & 3', link: '/items/act-2-3-items' },
        ],
      },
      {
        text: '🛠️ อื่นๆ',
        collapsed: true,
        items: [{ text: 'Template หน้าเควส', link: '/templates/quest-template' }],
      },
    ],

    outline: { label: 'ในหน้านี้', level: [2, 3] },
    docFooter: { prev: 'หน้าก่อนหน้า', next: 'หน้าถัดไป' },
    darkModeSwitchLabel: 'โหมดมืด',
    sidebarMenuLabel: 'เมนู',
    returnToTopLabel: 'กลับขึ้นบน',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'ค้นหา', buttonAriaLabel: 'ค้นหา' },
          modal: {
            noResultsText: 'ไม่พบผลลัพธ์',
            resetButtonTitle: 'ล้างคำค้นหา',
            footer: { selectText: 'เลือก', navigateText: 'เลื่อน', closeText: 'ปิด' },
          },
        },
      },
    },
  },
})
