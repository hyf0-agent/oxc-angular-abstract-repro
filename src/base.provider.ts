import { Injectable } from '@angular/core';

@Injectable()
export abstract class BaseProvider {
  protected abstract get name(): string;
  protected abstract initialize(): void;

  public greet(): string {
    return `Hello from ${this.name}`;
  }
}
