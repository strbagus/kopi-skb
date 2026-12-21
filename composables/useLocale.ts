export type Locale = 'id' | 'en'

interface BrewMethodCopy {
  name: string
  badge: string
  summary: string
  notes: string[]
}

interface RitualStep {
  num: string
  title: string
  desc: string
}

interface CopySchema {
  nav: {
    story: string
    brewing: string
    ritual: string
  }
  hero: {
    kicker: string
    intro: string
    cta: string
    secondaryNote: string
  }
  story: {
    label: string
    title: string
    paragraphs: string[]
    asideQuote: string
    asideCaption: string
  }
  brewing: {
    label: string
    title: string
    lead: string
    mokaPot: BrewMethodCopy
    filter: BrewMethodCopy
  }
  ritual: {
    label: string
    title: string
    steps: RitualStep[]
  }
  footer: {
    note: string
  }
}

const messages: Record<Locale, CopySchema> = {
  id: {
    nav: {
      story: 'Cerita',
      brewing: 'Seduhan',
      ritual: 'Santai'
    },
    hero: {
      kicker: 'Seduhan manual di waktu luang',
      intro:
        'Bukan kedai besar. Ini cuma hobi nyeduh kopi manual pas waktu luang, pakai moka pot dan filter coffee.',
      cta: 'Lihat cara seduh',
      secondaryNote: 'Sampingan santai · tanpa buru-buru'
    },
    story: {
      label: 'Sedikit cerita',
      title: 'Cuma iseng nyeduh pas lagi senggang',
      paragraphs: [
        'Kopi SKB mulai dari hal sederhana: aku suka proses nyeduh kopi manual. Ini cuma sampingan santai di sela kesibukan, nggak dibikin kaku atau serba profesional.',
        'Namanya Sak Karepe Bakul karena seduhannya memang ngikutin mood, biji yang ada, dan waktu luang. Kadang pengin yang tebal dari moka pot, kadang pengin yang ringan dari filter.',
        'Website ini cuma buat kenalan. Nggak ada daftar harga atau keranjang belanja, sekadar cerita kalau aku suka nyeduh kopi.'
      ],
      asideQuote: '"Nggak harus mewah atau buru-buru. Cukup air panas, biji yang pas, dan waktu santai."',
      asideCaption: 'Catatan kecil dari sudut seduh'
    },
    brewing: {
      label: 'Dua cara andalan',
      title: 'Cuma pakai Moka Pot & Filter Coffee',
      lead: 'Nggak banyak alat rumit. Dua metode manual ini sudah paling cukup buat nemenin waktu luang.',
      mokaPot: {
        name: 'Moka Pot',
        badge: 'Tebal & hangat',
        summary:
          'Diseduh pelan di atas kompor dengan tekanan uap. Hasilnya pekat, aromanya langsung keluar, dan paling pas buat dinikmati hangat atau dicampur sesuai selera.',
        notes: ['Karakter kuat & penuh', 'Tekanan uap kompor', 'Cocok buat mood santai']
      },
      filter: {
        name: 'Filter Coffee',
        badge: 'Kudu sabar',
        summary:
          'Dituang pelan pakai dripper kertas. Rasanya lebih ringan dan bersih, cocok buat melambat sebentar sesuai semangat "kudu sabar".',
        notes: ['Rasa bersih & ringan', 'Tuangan tangan pelan', 'Harum & bikin tenang']
      }
    },
    ritual: {
      label: 'Ritme sehari-hari',
      title: 'Sederhana, sesuai waktu yang ada',
      steps: [
        {
          num: '01',
          title: 'Ambil Biji',
          desc: 'Pilih biji yang lagi ada di meja, nggak perlu terlalu dipikirin.'
        },
        {
          num: '02',
          title: 'Seduh Pelan',
          desc: 'Panaskan moka pot atau tuang filter sedikit demi sedikit tanpa buru-buru.'
        },
        {
          num: '03',
          title: 'Nikmati Santai',
          desc: 'Duduk sebentar, seruput selagi hangat, lanjut aktivitas lagi.'
        }
      ]
    },
    footer: {
      note: 'Diseduh pas waktu luang.'
    }
  },
  en: {
    nav: {
      story: 'Story',
      brewing: 'Brewing',
      ritual: 'Ritual'
    },
    hero: {
      kicker: 'Manual coffee brewed in my free time',
      intro:
        "I just like brewing manual coffee in my free time. It's a small side hustle using a moka pot and filter coffee.",
      cta: 'How I brew',
      secondaryNote: 'Casual side hustle · no rush'
    },
    story: {
      label: 'A quick note',
      title: 'Just brewing whenever I have free time',
      paragraphs: [
        "Kopi SKB started from a simple habit: I enjoy making manual coffee. I'm not trying to run a serious corporate brand. It's just a casual side hustle outside daily work.",
        'That\'s why it\'s called Sak Karepe Bakul, which roughly means "whatever the brewer feels like." What I brew depends on my mood, the beans on the shelf, and whatever free time I have.',
        'This site is just a quick hello. There is no pricelist or checkout here, only a note that I brew manual coffee when things slow down.'
      ],
      asideQuote: '"It doesn\'t need to be fancy or rushed. Just hot water, good beans, and a quiet minute."',
      asideCaption: 'A small note from the brew corner'
    },
    brewing: {
      label: 'Two simple ways',
      title: 'Just Moka Pot & Filter Coffee',
      lead: 'No complicated gear. These two manual methods are all I need for an unhurried cup.',
      mokaPot: {
        name: 'Moka Pot',
        badge: 'Bold & comforting',
        summary:
          'Brewed on the stovetop with steam pressure. Strong, warm, and fragrant. Good straight up or mixed however you like.',
        notes: ['Warm & bold body', 'Stovetop pressure', 'Made for cozy moods']
      },
      filter: {
        name: 'Filter Coffee',
        badge: 'Slow & patient',
        summary:
          'Hand-poured slowly through paper. Lighter and cleaner, and a nice reason to pause for a few minutes (true to the "kudu sabar" spirit).',
        notes: ['Clean & gentle cup', 'Hand-poured slowly', 'Aromatic & calm']
      }
    },
    ritual: {
      label: 'How it goes',
      title: 'Simple, whenever time allows',
      steps: [
        {
          num: '01',
          title: 'Grab Some Beans',
          desc: 'Grab whatever beans are on the counter. No overthinking.'
        },
        {
          num: '02',
          title: 'Brew Slowly',
          desc: 'Warm up the moka pot or pour the filter bit by bit without rushing.'
        },
        {
          num: '03',
          title: 'Sip & Unwind',
          desc: 'Sit for a minute, drink it warm, and get back to your day.'
        }
      ]
    },
    footer: {
      note: 'Brewed in my free time.'
    }
  }
}

export const useLocale = () => {
  const locale = useState<Locale>('skb-locale', () => 'id')

  const syncHtmlLang = (lang: Locale) => {
    if (import.meta.client) {
      document.documentElement.lang = lang
    }
  }

  const setLocale = (next: Locale) => {
    locale.value = next
    if (import.meta.client) {
      localStorage.setItem('skb-locale', next)
    }
    syncHtmlLang(next)
  }

  const initLocale = () => {
    if (import.meta.client) {
      const saved = localStorage.getItem('skb-locale')
      if (saved === 'id' || saved === 'en') {
        locale.value = saved
      }
      syncHtmlLang(locale.value)
    }
  }

  const t = computed(() => messages[locale.value])

  return {
    locale,
    setLocale,
    initLocale,
    t
  }
}
