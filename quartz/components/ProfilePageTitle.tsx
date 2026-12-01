import { QuartzComponent } from "./types"

export default function ProfilePageTitle(PageTitle: QuartzComponent): QuartzComponent {
  const TitleWithProfiles: QuartzComponent = (props) => (
    <div class={["profile-title", props.displayClass].filter(Boolean).join(" ")}>
      <PageTitle {...props} />
      <div class="profile-links">
        <a href="https://github.com/Parsa-Aghasi" aria-label="GitHub" title="GitHub">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.49c-2.23.49-2.7-.95-2.7-.95-.37-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.32.67.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.7 7.7 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.74.54 1.49v2.19c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
        </a>
        <a href="https://www.linkedin.com/in/parsa-aghasi" aria-label="LinkedIn" title="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.66H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.61 0 4.27 2.37 4.27 5.46ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
          </svg>
        </a>
        <a href="https://motamem.org/profile/314704/" aria-label="Motamem" title="Motamem">
          <span class="profile-monogram" lang="fa" aria-hidden="true">م</span>
        </a>
      </div>
    </div>
  )

  TitleWithProfiles.css = PageTitle.css
  TitleWithProfiles.beforeDOMLoaded = PageTitle.beforeDOMLoaded
  TitleWithProfiles.afterDOMLoaded = PageTitle.afterDOMLoaded
  return TitleWithProfiles
}
