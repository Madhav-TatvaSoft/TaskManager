import { inject, Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class CommonService {
  private toastr = inject(ToastrService);

  showSuccess(message: string): void {
    this.toastr.success(message, 'Success');
  }

  showError(message: string): void {
    this.toastr.error(message, 'Error');
  }

  showInfo(message: string): void {
    this.toastr.info(message, 'Info');
  }
  showWarning(message: string): void {
    this.toastr.warning(message, 'Warning');
  }
}
