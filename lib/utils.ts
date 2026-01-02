import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Tailwind CSS 클래스를 병합하는 유틸리티 함수
 * clsx와 tailwind-merge를 조합하여 충돌하는 클래스를 올바르게 처리
 */
export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};


