import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp);
  return date.toLocaleString();
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'cached':
    case 'success':
      return 'text-green-500';
    case 'dynamic':
    case 'warning':
      return 'text-yellow-500';
    case 'error':
    case 'critical':
      return 'text-red-500';
    default:
      return 'text-gray-500';
  }
}

export function getStatusBadgeVariant(status: string): 'default' | 'secondary' | 'destructive' | 'outline' {
  switch (status) {
    case 'cached':
    case 'success':
      return 'default';
    case 'dynamic':
    case 'warning':
      return 'secondary';
    case 'error':
    case 'critical':
      return 'destructive';
    default:
      return 'outline';
  }
}
