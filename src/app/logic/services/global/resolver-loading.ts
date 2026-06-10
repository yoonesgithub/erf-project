import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ResolverLoading {
  // یک مجموعه سیگنال بیس برای ذخیره شناسه های فعال
  private readonly activeLoadings = signal<Set<string>>(new Set());

  // سیگنال برای وضعیت کلی لودینگ (اگر مجموعه خالی نبود => true)
  readonly isLoading = signal<boolean>(false);

  /**
   * شروع یک لودینگ با یک شناسه مشخص
   * @param id شناسه یکتا برای لودینگ
   */
  start(id: string): void {
    this.activeLoadings.update((set) => {
      set.add(id);
      return set;
    });
    this.updateIsLoading();
  }

  /**
   * اتمام لودینگ با شناسه مشخص
   * @param id شناسه یکتا برای لودینگ
   */
  stop(id: string): void {
    this.activeLoadings.update((set) => {
      set.delete(id);
      return set;
    });
    this.updateIsLoading();
  }

  // به‌روزرسانی وضعیت کلی isLoading برای مصرف‌کننده‌ها
  private updateIsLoading() {
    this.isLoading.set(this.activeLoadings().size > 0);
  }
}
