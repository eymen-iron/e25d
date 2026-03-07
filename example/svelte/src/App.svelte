<script lang="ts">
  import { e25d } from 'e25d'
  import { createTranslation } from 'e25d/vanilla'
  import home from './locales/home'
  import about from './locales/about'

  let lang: string = $state(e25d.language)
  let page: string = $state('home')
  let count: number = $state(0)

  const tHome = createTranslation(home, () => {
    lang = e25d.language
  })

  const tAbout = createTranslation(about)

  const toggleLang = () => {
    e25d.language = lang === 'en' ? 'tr' : 'en'
  }

  const increment = () => {
    count += 1
  }
</script>

<button class="lang-switcher" onclick={toggleLang}>
  {lang === 'en' ? 'TR' : 'EN'}
</button>

{#if page === 'home'}
  <main>
    <h1>{`${tHome.welcome}`}</h1>
    <p>{`${tHome.subtitle}`}</p>
    <p>{tHome.greeting({ name: 'Ali' })}</p>

    <div class="card">
      <button onclick={increment}>
        {tHome.counter({ count })}
      </button>
    </div>

    <button class="link" onclick={() => page = 'about'}>About →</button>
  </main>
{:else}
  <main>
    <h1>{`${tAbout.title}`}</h1>
    <p>{`${tAbout.description}`}</p>
    <p>{tAbout.team({ count: 4 })}</p>

    <button class="link" onclick={() => page = 'home'}>{`${tAbout.back}`}</button>
  </main>
{/if}

<style>
  main {
    text-align: center;
    padding: 2em;
  }
  .card {
    padding: 2em;
  }
  .lang-switcher {
    position: fixed;
    top: 16px;
    right: 16px;
    cursor: pointer;
  }
  .link {
    background: none;
    border: none;
    color: #646cff;
    text-decoration: underline;
    cursor: pointer;
    font-size: 1em;
  }
</style>
