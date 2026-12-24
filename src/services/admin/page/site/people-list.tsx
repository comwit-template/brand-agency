'use client'

import { ArrowLeftIcon, ArrowRightIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import type { SiteContent } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'

type Person = SiteContent['studio']['people'][number]
const MAX = 12

export function PeopleList({
  people,
  onChange,
}: {
  people: Person[]
  onChange(people: Person[]): void
}) {
  const replace = (index: number, change: Partial<Person>) =>
    onChange(people.map((person, i) => (i === index ? { ...person, ...change } : person)))
  function move(index: number, to: number) {
    const next = [...people]
    next.splice(to, 0, ...next.splice(index, 1))
    onChange(next)
  }
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {people.map((person, index) => (
        <div key={person.image.url + index} className="space-y-2">
          <PhotoField
            label={person.name || `${index + 1}번째 사람`}
            image={person.image}
            className="[&_button]:aspect-[3/4]"
            onChange={(image) => replace(index, { image })}
          />
          <Input
            aria-label={`${index + 1}번째 사람 이름`}
            placeholder="이름"
            value={person.name}
            maxLength={20}
            onChange={(event) => replace(index, { name: event.target.value })}
          />
          <Input
            aria-label={`${index + 1}번째 사람이 하는 일`}
            placeholder="하는 일"
            value={person.role}
            maxLength={24}
            onChange={(event) => replace(index, { role: event.target.value })}
          />
          <div className="flex">
            <Button
              variant="ghost"
              size="icon"
              aria-label="앞으로"
              disabled={index === 0}
              onClick={() => move(index, index - 1)}
            >
              <ArrowLeftIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="뒤로"
              disabled={index === people.length - 1}
              onClick={() => move(index, index + 1)}
            >
              <ArrowRightIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="ml-auto"
              aria-label="빼기"
              onClick={() => onChange(people.filter((_, i) => i !== index))}
            >
              <Trash2Icon />
            </Button>
          </div>
        </div>
      ))}
      {people.length < MAX ? (
        <PhotoField
          label="새 사람"
          image={null}
          className="[&_button]:aspect-[3/4]"
          onChange={(image) => onChange([...people, { image, name: '', role: '' }])}
        />
      ) : null}
    </div>
  )
}
