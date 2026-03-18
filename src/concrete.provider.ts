import { Injectable } from '@angular/core';
import { BaseProvider } from './base.provider';

@Injectable({ providedIn: 'root' })
export class ConcreteProvider extends BaseProvider {
  protected get name(): string {
    return 'Concrete';
  }
  protected initialize(): void {}
}
