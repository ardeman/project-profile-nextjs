import {
  FaAppStoreIos,
  FaFacebook,
  FaGithub,
  FaGooglePlay,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from 'react-icons/fa6'

import { TSocial } from './type'

export const youtubeChannel = {
  handle: '@MrArdeman',
  url: 'https://www.youtube.com/@MrArdeman',
}

export const socials: TSocial[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/ardeman',
    icon: <FaGithub className="h-5 w-5" />,
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ardeman/',
    icon: <FaLinkedin className="h-5 w-5" />,
  },
  {
    name: 'YouTube',
    url: youtubeChannel.url,
    icon: <FaYoutube className="h-5 w-5" />,
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/mr.ardeman/',
    icon: <FaInstagram className="h-5 w-5" />,
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/MrArdeman',
    icon: <FaFacebook className="h-5 w-5" />,
  },
  {
    name: 'Google Play',
    url: 'https://play.google.com/store/apps/dev?id=7867682702873066080',
    icon: <FaGooglePlay className="h-5 w-5" />,
  },
  {
    name: 'App Store',
    url: 'https://apps.apple.com/developer/ardeman/id6823508007',
    icon: <FaAppStoreIos className="h-5 w-5" />,
  },
]
