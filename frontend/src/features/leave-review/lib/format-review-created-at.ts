/** Formats `User.ReviewListItem.createdAt` for display in the user’s locale. */
export function formatReviewCreatedAtLabel(
  iso: string,
  locale: string,
  dateUnavailable: string,
): string {
  const d = new Date(iso);
  return Number.isFinite(d.getTime())
    ? new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(d)
    : dateUnavailable;
}
