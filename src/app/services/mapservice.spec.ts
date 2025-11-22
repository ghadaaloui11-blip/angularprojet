import { TestBed } from '@angular/core/testing';

import { Mapservice } from './mapservice';

describe('Mapservice', () => {
  let service: Mapservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mapservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
