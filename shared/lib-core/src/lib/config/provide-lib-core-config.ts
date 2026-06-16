import { Provider } from '@angular/core';
import { LIB_CORE_CONFIG, LibCoreConfig } from './lib-core-config';

export function provideLibCoreConfig(config: LibCoreConfig): Provider {
  return { provide: LIB_CORE_CONFIG, useValue: config };
}

