import { inject, Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class Notif {
 private msg = inject(MessageService);
 private newMsg(severity: string, summary: string, detail: string) {
  this.msg.add({
    severity,
    summary,
    detail
  })
 }

 success(summary: string, detail: string) {
  this.newMsg('success', summary, detail);
 }
 info(summary: string, detail: string) {
  this.newMsg('info', summary, detail);
 }
 error(summary: string, detail: string) {
  this.newMsg('error', summary, detail);
 }

}
