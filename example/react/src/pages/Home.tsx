import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'e25d/react'
import home from '../locales/home'

export default function Home() {
  const t = useTranslation(home)
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>{`${t.welcome}`}</h1>
      <p>{`${t.subtitle}`}</p>
      <p>{t.greeting({ name: 'Ali' })}</p>

      <div className="card">
        <button onClick={() => setCount((c) => c + 1)}>
          {t.counter({ count })}
        </button>
      </div>

      <Link to="/about">About →</Link>
    </>
  )
}
