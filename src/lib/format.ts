import type { Job } from "../data/jobs";

export function formatLakhs(value: number): string {
  return `₹${value}L`;
}

export function hasSalary(job: Job): job is Job & { salaryMin: number; salaryMax: number } {
  return job.salaryMin !== undefined && job.salaryMax !== undefined;
}

export function formatSalary(job: Job): string {
  if (!hasSalary(job)) return "Salary not disclosed";
  return `${formatLakhs(job.salaryMin)}–${formatLakhs(job.salaryMax)}`;
}

export function formatPosted(days: number): string {
  if (days === 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  return `Posted ${days} days ago`;
}
