import bandstandClose from '../assets/1.jpg'
import pinUpGirlsWide from '../assets/2.jpg'
import pinUpGirlsClose from '../assets/3.jpg'
import bandstandWide from '../assets/4.jpg'
import terrorRoom from '../assets/terror-room.jpg'
import terrorProfile from '../assets/terror-profile.jpg'
import terrorLead from '../assets/terror-lead.jpg'

export const screenCredit = {
  production: 'The Terror: Devil in Silver',
  role: 'Young Arnold',
  company: 'AMC / Shudder / Scott Free Productions',
  director: 'Craig William Macneill',
}

export const screenWork = {
  title: screenCredit.production,
  detail: `${screenCredit.role} · AMC / Shudder`,
  images: [
    {
      src: terrorLead,
      alt: 'Christopher Rhodes as Young Arnold sits across from a woman',
    },
    {
      src: terrorRoom,
      alt: 'Christopher Rhodes as Young Arnold in a dimly lit room',
    },
    { src: terrorProfile, alt: 'Young Arnold looks up against a bare wall' },
  ],
}

export const stageWork = [
  {
    title: 'Bandstand',
    detail: 'Wayne Wright',
    images: [
      {
        src: bandstandClose,
        alt: 'Christopher Rhodes as Wayne Wright stands alone under a spotlight',
      },
      {
        src: bandstandWide,
        alt: 'The Bandstand ensemble performs under blue and purple stage lights',
      },
    ],
  },
  {
    id: 'the-pin-up-girls',
    title: 'The Pin-Up Girls',
    detail: 'Joel · Playhouse on Park',
    images: [
      {
        src: pinUpGirlsWide,
        alt: 'Christopher Rhodes as Joel raises his fist in a VFW hall',
      },
      {
        src: pinUpGirlsClose,
        objectPosition: 'center 26%',
        alt: 'Joel stands beside a piano decorated with Christmas stockings',
      },
    ],
  },
]
