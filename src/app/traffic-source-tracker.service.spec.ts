import { TestBed } from '@angular/core/testing';

import { TrafficSourceTrackerService } from './traffic-source-tracker.service';

describe('TrafficSourceTrackerService', () => {
  let service: TrafficSourceTrackerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrafficSourceTrackerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
