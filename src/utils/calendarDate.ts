// Content dates such as "2026-07" or "2026-07-01" name calendar dates, not
// instants. Parse them to UTC midnight and format them in UTC so every visitor
// sees the same month and year, whatever their time zone.
export const CALENDAR_TIME_ZONE = 'UTC'

export const parseCalendarDate = (value: string): Date => {
  const iso = value.trim().match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/)
  if (iso) {
    const [, year, month, day] = iso
    return new Date(Date.UTC(Number(year), month ? Number(month) - 1 : 0, day ? Number(day) : 1))
  }
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return parsed
  return new Date(Date.UTC(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()))
}

export const formatCalendarMonth = (
  value: string,
  locale: string,
  month: 'short' | 'long' = 'short',
): string | undefined => {
  const date = parseCalendarDate(value)
  if (Number.isNaN(date.getTime())) return undefined
  return date.toLocaleDateString(locale, { year: 'numeric', month, timeZone: CALENDAR_TIME_ZONE })
}

export const calendarYear = (value: string): string | undefined => {
  const date = parseCalendarDate(value)
  return Number.isNaN(date.getTime()) ? undefined : String(date.getUTCFullYear())
}
