'use client'

import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { Cover, PhotoRows, useContent } from '@/services/app/_components'
import styles from './studio.module.css'

export default function StudioPage() {
  const { studio } = useContent()
  const showFrames = sampleSite && studio.people.length === 0
  return (
    <>
      <header className={styles.top}>
        <h1 className="type-title">{studio.title}</h1>
        <p className="type-body">{studio.body}</p>
      </header>
      <Cover image={studio.photo} tall={studio.photoTall} alt={siteCopy.label.studio} first />
      <section className={styles.block}>
        <h2 className="type-title">하는 일</h2>
        <dl className={styles.services}>
          {studio.services.map(({ title, body }) => (
            <div key={title}>
              <dt className="type-heading">{title}</dt>
              <dd className="type-body">{body}</dd>
            </div>
          ))}
        </dl>
      </section>
      {studio.photos.length ? (
        <div className={styles.photos}>
          <PhotoRows
            items={studio.photos.map(({ label, image }) => ({
              key: image.url,
              image,
              node: (
                <img
                  src={image.url}
                  alt={label}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                />
              ),
            }))}
          />
        </div>
      ) : null}
      {studio.people.length || showFrames ? (
        <section className={styles.people} aria-hidden={showFrames}>
          <h2 className="type-title">함께하는 사람</h2>
          <ul>
            {showFrames &&
              Array.from({ length: 5 }, (_, index) => <li key={index} className={styles.frame} />)}
            {studio.people.map(({ name, role, image }) => (
              <li key={name}>
                <img
                  src={image.url}
                  alt={name}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                />
                <strong>{name}</strong>
                <span>{role}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}
