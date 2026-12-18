'use client'

import React, { useEffect, useId, useMemo, useRef, useState } from 'react'

import { track } from '@/components/analytics/track'
import { Turnstile, type TurnstileHandle } from './Turnstile'

export type FormFieldDef = {
  name:
    | 'name'
    | 'company'
    | 'email'
    | 'phone'
    | 'service'
    | 'budget'
    | 'timeline'
    | 'message'
    | 'consent'
  label: string
  required: boolean
  width: 'full' | 'half'
  placeholder?: string | null
  options?: string[]
}

type Props = {
  formKey: string
  fields: FormFieldDef[]
  services: string[]
  submitLabel: string
  consentText?: string | null
  confirmation: React.ReactNode
  pageType: string
  serviceGroup?: string
  ctaLocation: string
  defaultService?: string
}

const AUTOCOMPLETE: Partial<Record<FormFieldDef['name'], string>> = {
  name: 'name',
  company: 'organization',
  email: 'email',
  phone: 'tel',
}
const INPUT_TYPE: Partial<Record<FormFieldDef['name'], string>> = { email: 'email', phone: 'tel' }

function newKey() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`
}

export function EnquiryFormClient({
  formKey,
  fields,
  services,
  submitLabel,
  consentText,
  confirmation,
  pageType,
  serviceGroup,
  ctaLocation,
  defaultService,
}: Props) {
  const uid = useId()
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const idempotencyKey = useRef<string>(newKey())
  const startedAt = useRef<number>(0)
  const summaryRef = useRef<HTMLDivElement>(null)
  const turnstile = useRef<TurnstileHandle>(null)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
    if (status === 'error') summaryRef.current?.focus()
  }, [status])

  const serviceOptions = useMemo(() => [...services, 'Other / not sure'], [services])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'submitting') return
    const fd = new FormData(e.currentTarget)
    const data: Record<string, unknown> = {}
    for (const f of fields)
      data[f.name] =
        f.name === 'consent' ? fd.get('consent') === 'on' : String(fd.get(f.name) ?? '')
    const params = new URLSearchParams(window.location.search)
    const utm: Record<string, string> = {}
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) {
      const v = params.get(k) ?? sessionStorage.getItem(k)
      if (v) utm[k] = v.slice(0, 200)
    }
    setStatus('submitting')
    setErrors({})
    setMessage(null)
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          formKey,
          idempotencyKey: idempotencyKey.current,
          data,
          website: String(fd.get('website') ?? ''),
          startedAt: startedAt.current,
          sourcePath: window.location.pathname,
          referrer: document.referrer || undefined,
          utm,
          ctaLocation,
          turnstileToken: turnstile.current?.token() ?? undefined,
        }),
      })
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        leadId?: string
        duplicate?: boolean
        error?: string
        fieldErrors?: Record<string, string>
        category?: string
      }
      if (res.ok && json.ok) {
        setStatus('success')
        if (!json.duplicate && json.leadId) {
          track('generate_lead', {
            lead_id: json.leadId,
            form_id: formKey,
            page_type: pageType,
            service_group: serviceGroup,
            cta_location: ctaLocation,
          })
        }
        return
      }
      turnstile.current?.reset() // tokens are single-use
      setErrors(json.fieldErrors ?? {})
      setMessage(json.error ?? 'Your enquiry was not sent. Check your connection and try again.')
      setStatus('error')
      track('form_error', { form_id: formKey, category: json.category ?? `http_${res.status}` })
    } catch {
      setMessage('Your enquiry was not sent. Check your connection and try again, or call us.')
      setStatus('error')
      track('form_error', { form_id: formKey, category: 'network' })
    }
  }

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border-l-4 border-signal bg-signal-tint p-6 outline-none"
      >
        <p className="text-step-1 font-bold">Enquiry sent</p>
        <div className="mt-2">{confirmation}</div>
      </div>
    )
  }

  const errorList = Object.entries(errors)
  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid grid-cols-2 gap-x-5 gap-y-5"
      aria-describedby={message ? `${uid}-summary` : undefined}
    >
      {message ? (
        <div
          ref={summaryRef}
          id={`${uid}-summary`}
          tabIndex={-1}
          role="alert"
          className="col-span-2 border-l-4 border-danger bg-white p-4 outline-none"
        >
          <p className="font-semibold text-danger">{message}</p>
          {errorList.length ? (
            <ul className="mt-2 list-disc pl-5">
              {errorList.map(([name, msg]) => (
                <li key={name}>
                  <a href={`#${uid}-${name}`} className="underline">
                    {msg}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
      {fields.map((f) => {
        const id = `${uid}-${f.name}`
        const err = errors[f.name]
        const describedBy = err ? `${id}-error` : undefined
        const span = f.width === 'half' ? 'col-span-2 sm:col-span-1' : 'col-span-2'
        const base =
          'mt-1.5 block w-full rounded-[var(--radius-sm)] border bg-white px-3.5 py-3 text-ink placeholder:text-stone/70 focus:border-signal focus:outline-none focus-visible:outline-3 focus-visible:outline-route ' +
          (err ? 'border-danger' : 'border-ink/30')
        const label = (
          <span className="font-semibold">
            {f.label}
            {f.required ? (
              <span aria-hidden="true"> *</span>
            ) : (
              <span className="font-normal text-stone"> (optional)</span>
            )}
          </span>
        )
        if (f.name === 'consent') {
          return (
            <div key={f.name} className="col-span-2">
              <label htmlFor={id} className="flex items-start gap-3">
                <input
                  id={id}
                  name="consent"
                  type="checkbox"
                  required={f.required}
                  aria-invalid={!!err}
                  aria-describedby={describedBy}
                  className="mt-1 h-5 w-5 accent-signal"
                />
                <span>{consentText || f.label}</span>
              </label>
              {err ? (
                <p id={`${id}-error`} className="mt-1 text-step--1 font-semibold text-danger">
                  {err}
                </p>
              ) : null}
            </div>
          )
        }
        return (
          <div key={f.name} className={span}>
            <label htmlFor={id}>{label}</label>
            {f.name === 'message' ? (
              <textarea
                id={id}
                name={f.name}
                rows={5}
                required={f.required}
                maxLength={4000}
                placeholder={f.placeholder ?? undefined}
                aria-invalid={!!err}
                aria-describedby={describedBy}
                className={base}
              />
            ) : f.name === 'service' || f.name === 'budget' || f.name === 'timeline' ? (
              <select
                id={id}
                name={f.name}
                required={f.required}
                aria-invalid={!!err}
                aria-describedby={describedBy}
                className={base}
                defaultValue={f.name === 'service' ? (defaultService ?? '') : ''}
              >
                <option value="">Select…</option>
                {(f.name === 'service' ? serviceOptions : (f.options ?? [])).map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={f.name}
                type={INPUT_TYPE[f.name] ?? 'text'}
                autoComplete={AUTOCOMPLETE[f.name]}
                required={f.required}
                maxLength={f.name === 'email' ? 254 : 160}
                placeholder={f.placeholder ?? undefined}
                aria-invalid={!!err}
                aria-describedby={describedBy}
                className={base}
              />
            )}
            {err ? (
              <p id={`${id}-error`} className="mt-1 text-step--1 font-semibold text-danger">
                {err}
              </p>
            ) : null}
          </div>
        )
      })}
      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="col-span-2">
        <Turnstile ref={turnstile} />
      </div>
      <div className="col-span-2">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === 'submitting'}
          aria-disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Sending…' : submitLabel}
        </button>
      </div>
    </form>
  )
}
