import type { Job } from "../data/jobs";

export function formatLakhs(value: number): string {
  return `₹${value}L`;
}

export function formatSalary(job: Job): string {
  return `${formatLakhs(job.salaryMin)}–${formatLakhs(job.salaryMax)}`;
}

export function formatPosted(days: number): string {
  if (days === 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  return `Posted ${days} days ago`;
}
