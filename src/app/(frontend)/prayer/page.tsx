
import type { Metadata } from 'next'
import { PageHero } from '@/components/parish/PageHero'
import { Reveal } from '@/components/parish/Reveal'

const siteUrl =
  'https://martyrs-of-uganda-catholic-church.vercel.app'

const parishName = "Martyrs' of Uganda Catholic Church"

const description =
  "Discover traditional Catholic prayers, the Holy Rosary, Divine Mercy Chaplet and Stations of the Cross. Find daily prayers and devotions at Martyrs' of Uganda Catholic Church in Mamprobi, Accra."

export const metadata: Metadata = {
  title: 'Catholic Prayers, Rosary & Devotions',
  description,

  alternates: {
    canonical: '/prayer',
  },

  keywords: [
    'Catholic prayers Ghana',
    'Traditional Catholic prayers',
    'Our Father prayer',
    'Hail Mary prayer',
    'Catholic morning and evening prayers',
    'Holy Rosary mysteries',
    'How to pray the Rosary',
    'Divine Mercy Chaplet',
    'Stations of the Cross',
    'Marian prayers and devotions',
    'Catholic prayer library Accra',
    "Martyrs' of Uganda Catholic Church",
  ],

  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: `${siteUrl}/prayer`,
    siteName: parishName,
    title: `Catholic Prayers, Rosary & Devotions | ${parishName}`,
    description,
  },

  twitter: {
    card: 'summary',
    title: `Catholic Prayers, Rosary & Devotions | ${parishName}`,
    description,
  },
}

const prayerGroups = [
  {
    title: 'Traditional Catholic Prayers',
    intro: 'The prayers at the heart of Catholic life and devotion.',
    prayers: [
      { name: 'The Sign of the Cross', text: 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.' },
      { name: 'The Our Father', text: 'Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.' },
      { name: 'The Hail Mary', text: 'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.' },
      { name: 'Glory Be', text: 'Glory be to the Father, and to the Son, and to the Holy Spirit, as it was in the beginning, is now, and ever shall be, world without end. Amen.' },
      { name: 'The Apostles’ Creed', text: 'I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead. I believe in the Holy Spirit, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.' },
      { name: 'The Nicene Creed', text: 'I believe in one God, the Father almighty, maker of heaven and earth, of all things visible and invisible. I believe in one Lord Jesus Christ, the Only Begotten Son of God, born of the Father before all ages. God from God, Light from Light, true God from true God, begotten, not made, consubstantial with the Father; through him all things were made. For us men and for our salvation he came down from heaven, and by the Holy Spirit was incarnate of the Virgin Mary, and became man. For our sake he was crucified under Pontius Pilate, he suffered death and was buried, and rose again on the third day in accordance with the Scriptures. He ascended into heaven and is seated at the right hand of the Father. He will come again in glory to judge the living and the dead and his kingdom will have no end. I believe in the Holy Spirit, the Lord, the giver of life, who proceeds from the Father and the Son, who with the Father and the Son is adored and glorified, who has spoken through the prophets. I believe in one, holy, catholic and apostolic Church. I confess one Baptism for the forgiveness of sins and I look forward to the resurrection of the dead and the life of the world to come. Amen.' },
      { name: 'Act of Contrition', text: 'O my God, I am heartily sorry for having offended you, and I detest all my sins because of your just punishments, but most of all because they offend you, my God, who are all good and deserving of all my love. I firmly resolve, with the help of your grace, to sin no more and to avoid the near occasions of sin. Amen.' },
      { name: 'Hail Holy Queen', text: 'Hail, Holy Queen, Mother of Mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary. Pray for us, O holy Mother of God, that we may be made worthy of the promises of Christ. Amen.' },
      { name: 'The Fatima Prayer', text: 'O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to heaven, especially those in most need of your mercy.' },
      { name: 'Prayer to Saint Michael', text: 'Saint Michael the Archangel, defend us in battle. Be our protection against the wickedness and snares of the devil. May God rebuke him, we humbly pray; and do thou, O Prince of the heavenly host, by the power of God, cast into hell Satan and all the evil spirits who prowl about the world seeking the ruin of souls. Amen.' },
    ],
  },
  {
    title: 'Daily Catholic Prayers',
    intro: 'Begin and end each day with God.',
    prayers: [
      { name: 'Morning Offering', text: 'O Jesus, through the Immaculate Heart of Mary, I offer you my prayers, works, joys and sufferings of this day for all the intentions of your Sacred Heart, in union with the Holy Sacrifice of the Mass throughout the world, for the salvation of souls, the reparation of sins and the reunion of all Christians. Amen.' },
      { name: 'Morning Prayer', text: 'Heavenly Father, thank you for the gift of this new day. Guide my thoughts, words and actions. Give me strength to do what is right, patience in difficulties and love for everyone I meet. May everything I do today bring glory to your name. Through Christ our Lord. Amen.' },
      { name: 'Evening Prayer', text: 'Heavenly Father, I thank you for the blessings of this day. Forgive me for the times I have failed to love you and my neighbour. Bless my family, protect those in danger, comfort those who suffer and grant me a peaceful night. Through Christ our Lord. Amen.' },
      { name: 'Night Prayer', text: 'Lord Jesus Christ, I place myself in your loving care tonight. Watch over me as I sleep. Protect my family and all those who are dear to me. Give rest to the weary and hope to those who are troubled. Into your hands, Lord, I commend my spirit. Amen.' },
      { name: 'Grace Before Meals', text: 'Bless us, O Lord, and these your gifts, which we are about to receive from your bounty, through Christ our Lord. Amen.' },
      { name: 'Grace After Meals', text: 'We give you thanks, almighty God, for all your benefits, who live and reign forever. Amen.' },
    ],
  },
  {
    title: 'Marian Prayers and Devotions',
    intro: 'Pray with Mary, the Mother of Jesus, and ask for her intercession.',
    prayers: [
      { name: 'The Angelus', text: 'The Angel of the Lord declared unto Mary. And she conceived of the Holy Spirit. Hail Mary.\n\nBehold the handmaid of the Lord. Be it done unto me according to thy word. Hail Mary.\n\nAnd the Word was made flesh. And dwelt among us. Hail Mary.\n\nPray for us, O holy Mother of God, that we may be made worthy of the promises of Christ.\n\nLet us pray: Pour forth, we beseech thee, O Lord, thy grace into our hearts; that we, to whom the Incarnation of Christ thy Son was made known by the message of an angel, may by his Passion and Cross be brought to the glory of his Resurrection. Through the same Christ our Lord. Amen.' },
      { name: 'Memorare', text: 'Remember, O most gracious Virgin Mary, that never was it known that anyone who fled to thy protection, implored thy help, or sought thy intercession was left unaided. Inspired by this confidence, I fly unto thee, O Virgin of virgins, my Mother. To thee do I come, before thee I stand, sinful and sorrowful. O Mother of the Word Incarnate, despise not my petitions, but in thy mercy hear and answer me. Amen.' },
      { name: 'Regina Caeli', text: 'Queen of Heaven, rejoice, alleluia. For he whom you did merit to bear, alleluia, has risen as he said, alleluia. Pray for us to God, alleluia.\n\nRejoice and be glad, O Virgin Mary, alleluia. For the Lord has truly risen, alleluia.\n\nLet us pray: O God, who gave joy to the world through the Resurrection of your Son, our Lord Jesus Christ, grant, we beseech you, that through the intercession of the Virgin Mary, his Mother, we may attain the joys of everlasting life. Through Christ our Lord. Amen.' },
    ],
  },
  {
    title: 'Prayers for Special Intentions',
    intro: 'Bring your needs and the needs of others before God.',
    prayers: [
      { name: 'Prayer for Healing', text: 'Lord Jesus, divine healer, you welcomed the sick and brought comfort to those who suffered. Look with compassion upon all who are ill. Grant them strength, healing and peace. Guide doctors, nurses and caregivers, and help families remain hopeful. May your loving presence sustain everyone in need. Amen.' },
      { name: 'Prayer for the Sick', text: 'Merciful Father, we commend all those who are sick into your loving hands. Ease their pain, calm their fears and strengthen their hearts. May they know that they are never alone, for you are always near. Through Christ our Lord. Amen.' },
      { name: 'Prayer for the Faithful Departed', text: 'Eternal rest grant unto them, O Lord, and let perpetual light shine upon them. May they rest in peace. Amen.' },
      { name: 'Prayer for Families', text: 'Heavenly Father, bless our families with unity, patience, forgiveness and love. Protect our homes from division and guide parents, children and all family members to grow together in faith. May our families become places of peace and kindness. Through Christ our Lord. Amen.' },
      { name: 'Prayer for Peace', text: 'Lord Jesus, Prince of Peace, bring peace to our hearts, our homes and our world. Guide leaders to act with wisdom and justice. Comfort those affected by conflict and teach us to forgive, reconcile and live as brothers and sisters. Amen.' },
      { name: 'Prayer for Vocations', text: 'Lord of the harvest, send labourers into your harvest. Inspire young people to hear your call and give them courage to follow you. Bless priests, religious men and women, deacons and all who serve your Church. Through Christ our Lord. Amen.' },
      { name: 'Prayer of Thanksgiving', text: 'Heavenly Father, I thank you for the gift of life, for your mercy, for my family and for every blessing, seen and unseen. Help me never to take your goodness for granted. May my life become a constant offering of gratitude and love. Amen.' },
    ],
  },
]

const mysteries = [
  { title: 'Joyful Mysteries', days: 'Monday and Saturday', items: ['The Annunciation', 'The Visitation', 'The Nativity of Jesus', 'The Presentation of Jesus in the Temple', 'The Finding of Jesus in the Temple'] },
  { title: 'Sorrowful Mysteries', days: 'Tuesday and Friday', items: ['The Agony of Jesus in the Garden', 'The Scourging at the Pillar', 'The Crowning with Thorns', 'The Carrying of the Cross', 'The Crucifixion and Death of Jesus'] },
  { title: 'Glorious Mysteries', days: 'Wednesday and Sunday', items: ['The Resurrection of Jesus', 'The Ascension of Jesus', 'The Descent of the Holy Spirit', 'The Assumption of Mary', 'The Coronation of Mary'] },
  { title: 'Luminous Mysteries', days: 'Thursday', items: ['The Baptism of Jesus in the Jordan', 'The Wedding at Cana', 'The Proclamation of the Kingdom of God', 'The Transfiguration', 'The Institution of the Eucharist'] },
]

const stations = [
  'Jesus is condemned to death.',
  'Jesus takes up his cross.',
  'Jesus falls for the first time.',
  'Jesus meets his sorrowful Mother.',
  'Simon of Cyrene helps Jesus carry the cross.',
  'Veronica wipes the face of Jesus.',
  'Jesus falls for the second time.',
  'Jesus meets the women of Jerusalem.',
  'Jesus falls for the third time.',
  'Jesus is stripped of his garments.',
  'Jesus is nailed to the cross.',
  'Jesus dies upon the cross.',
  'Jesus is taken down from the cross.',
  'Jesus is laid in the tomb.',
]

export default function PrayerPage() {
  return (
    <>
      <Reveal>
        <PageHero
          eyebrow="Prayer and reflection"
          title="Pray where you are."
          accent="Grow in grace."
          intro="Discover traditional Catholic prayers, devotions and reflections. Whether you are beginning your prayer journey or deepening your faith, take a moment to be with God."
        />
      </Reveal>

      <section className="section-shell py-14 sm:py-20">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">A Catholic prayer library</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Words that bring us closer to God.
            </h2>
            <p className="mt-4 text-sm leading-7 text-current/60">
              Explore prayers for everyday life, devotion, healing,
              thanksgiving and spiritual growth.
            </p>
          </div>
        </Reveal>

        <div className="space-y-5">
          {prayerGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 120}>
              <details
                open={index === 0}
                className="group rounded-3xl border border-current/10 bg-current/[.02]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-6 sm:p-8">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#9d6247]">
                      PRAYER COLLECTION 0{index + 1}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-current/50">
                      {group.intro}
                    </p>
                  </div>
                  <span className="text-2xl text-[#9d6247] transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <div className="space-y-3 px-5 pb-6 sm:px-8 sm:pb-8">
                  {group.prayers.map((prayer) => (
                    <details
                      key={prayer.name}
                      className="rounded-2xl border border-current/10 p-5"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                        <span className="font-serif text-xl">{prayer.name}</span>
                        <span className="text-sm text-[#9d6247]">Read +</span>
                      </summary>
                      <p className="mt-4 whitespace-pre-line text-sm leading-8 text-current/70">
                        {prayer.text}
                      </p>
                    </details>
                  ))}
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#e3d6c4] py-16 text-[#241f1b] sm:py-24">
        <div className="section-shell">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#8b2635]">
              Marian devotion
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              The Holy Rosary.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 opacity-70">
              The Rosary is a meditation on the life of Jesus Christ
              through the eyes of Mary. Pray the mysteries and reflect
              on the Gospel.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {mysteries.map((mystery, index) => (
              <Reveal key={mystery.title} delay={index * 120}>
                <details className="h-full rounded-2xl border border-[#241f1b]/15 bg-white/35 p-6">
                  <summary className="cursor-pointer font-serif text-2xl">
                    {mystery.title}
                    <span className="mt-2 block font-sans text-xs text-[#8b2635]">
                      {mystery.days}
                    </span>
                  </summary>
                  <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-6">
                    {mystery.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </details>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150}>
            <div className="mt-8 rounded-2xl bg-white/45 p-6 sm:p-8">
              <h3 className="font-serif text-2xl">How to pray the Rosary</h3>
              <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-7 opacity-80">
                <li>Make the Sign of the Cross and pray the Apostles' Creed.</li>
                <li>Pray one Our Father.</li>
                <li>Pray three Hail Marys for faith, hope and charity.</li>
                <li>Pray the Glory Be.</li>
                <li>Announce the first mystery and pray one Our Father.</li>
                <li>Pray ten Hail Marys while meditating on the mystery.</li>
                <li>Pray the Glory Be and the Fatima Prayer.</li>
                <li>Repeat for the remaining four mysteries.</li>
                <li>Conclude with the Hail Holy Queen and the closing prayer.</li>
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-24">
        <Reveal>
          <p className="eyebrow">Trust in God's mercy</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            The Divine Mercy Chaplet.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-current/60">
            A devotion centred on the mercy of Jesus Christ, traditionally
            prayed using Rosary beads.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-3xl border border-current/10 p-7">
              <h3 className="font-serif text-2xl">Opening prayers</h3>
              <p className="mt-4 text-sm leading-7 text-current/65">
                Begin with the Sign of the Cross, then pray the Our Father,
                Hail Mary and Apostles' Creed.
              </p>
              <p className="mt-4 text-sm leading-7 text-current/65">
                Optional opening prayer: You expired, Jesus, but the source
                of life gushed forth for souls, and the ocean of mercy opened
                up for the whole world. O Fount of Life, unfathomable Divine
                Mercy, envelop the whole world and empty yourself out upon us.
              </p>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article className="h-full rounded-3xl border border-current/10 p-7">
              <h3 className="font-serif text-2xl">On the large beads</h3>
              <p className="mt-4 text-sm leading-8 text-current/65">
                Eternal Father, I offer you the Body and Blood, Soul and
                Divinity of your dearly beloved Son, our Lord Jesus Christ,
                in atonement for our sins and those of the whole world.
              </p>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="h-full rounded-3xl border border-current/10 p-7">
              <h3 className="font-serif text-2xl">On the small beads</h3>
              <p className="mt-4 text-sm leading-8 text-current/65">
                For the sake of his sorrowful Passion, have mercy on us
                and on the whole world.
              </p>
              <p className="mt-4 text-xs text-current/45">
                Repeat ten times in each decade, for five decades.
              </p>
            </article>
          </Reveal>

          <Reveal delay={220}>
            <article className="h-full rounded-3xl border border-current/10 p-7">
              <h3 className="font-serif text-2xl">Closing prayer</h3>
              <p className="mt-4 text-sm leading-8 text-current/65">
                Holy God, Holy Mighty One, Holy Immortal One, have mercy
                on us and on the whole world. Amen.
              </p>
              <p className="mt-4 text-xs text-current/45">Pray three times.</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#221e1a] py-16 text-[#f5f0e8] sm:py-24">
        <div className="section-shell">
          <Reveal>
            <p className="eyebrow text-[#d69e7b]">Lenten devotion</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
              Stations of the Cross.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
              Walk spiritually with Jesus through his Passion and death.
              Pause at each station and reflect on his sacrifice and love.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {stations.map((station, index) => (
              <Reveal key={station} delay={(index % 4) * 100}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 p-5">
                  <span className="font-serif text-2xl text-[#d69e7b]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="pt-1 text-sm leading-7 text-white/75">
                    {station}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150}>
            <div className="mt-8 rounded-2xl bg-white/5 p-6 sm:p-8">
              <h3 className="font-serif text-2xl">A prayer before the Cross</h3>
              <p className="mt-4 max-w-2xl text-sm leading-8 text-white/70">
                Lord Jesus, as I walk with you through your Passion,
                help me understand the depth of your love. Give me
                compassion for those who suffer, courage in difficulties
                and the grace to carry my daily cross with faith.
                May I always remain close to you. Amen.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-24">
        <Reveal>
          <div className="rounded-[2rem] bg-[#e3d6c4] p-8 text-[#241f1b] sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#8b2635]">
              A moment with God
            </p>
            <h2 className="mt-5 max-w-3xl font-serif text-3xl leading-tight sm:text-5xl">
              “Speak, Lord, for your servant is listening.”
            </h2>
            <p className="mt-3 text-sm opacity-60">1 Samuel 3:9</p>
            <p className="mt-6 max-w-2xl text-sm leading-7 opacity-75">
              Pause for a moment. Give thanks, ask for guidance, pray
              for someone in need, and entrust your day to God.
              Remember that prayer is not only speaking to God,
              but also making room to listen.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  )
}
