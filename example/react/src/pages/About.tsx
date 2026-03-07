import { Link } from 'react-router-dom'
import { useTranslation } from 'e25d/react'
import about from '../locales/about'

export default function About() {
  const t = useTranslation(about)

  return (
    <>
      <h1>{`${t.title}`}</h1>
      <p>{`${t.description}`}</p>
      <p>{t.team({ count: 4 })}</p>

      <Link to="/">{`${t.back}`}</Link>
    </>
  )
}
