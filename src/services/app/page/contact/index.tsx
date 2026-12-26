'use client'

import { useSearchParams } from 'next/navigation'
import { sampleSite } from '@/lib/site-mode'
import { workId } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { useWork } from '@/services/app/state/work'
import { ContactForm } from './contact-form'
import { ContactSent } from './contact-sent'
import styles from './contact.module.css'

export default function ContactPage() {
  const { company, contact } = useContent()
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  const from = workId.safeParse(useSearchParams().get('work')).data
  return (
    <div className={styles.page}>
      <header>
        <h1 className="type-title">{contact.title}</h1>
        <p className="type-body">{contact.body}</p>
        {sampleSite ? (
          <p className="font-semibold">현재 문의는 전송되지 않습니다. 실제 개인정보 대신 임의의 정보를 입력해 주세요.</p>
        ) : (
          <address>
            {company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : null}
            <a href={`tel:${company.phone}`}>{company.phone}</a>
          </address>
        )}
      </header>
      {inquiry.sent ? (
        <ContactSent sent={inquiry.sent} onReset={inquiry.actions.reset} />
      ) : from ? (
        <FormFromWork id={from} />
      ) : (
        <ContactForm from={null} />
      )}
    </div>
  )
}

/** 작업에서 넘어온 문의. 숨기거나 지운 작업이면 빈 문의로 연다. */
function FormFromWork({ id }: { id: string }) {
  const work = useWork((state) => ({ detail: state.detail.suspend(id) }))
  return <ContactForm key={id} from={work.detail.data} />
}
