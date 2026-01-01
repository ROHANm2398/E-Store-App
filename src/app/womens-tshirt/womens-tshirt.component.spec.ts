import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WomensTshirtComponent } from './womens-tshirt.component';

describe('WomensTshirtComponent', () => {
  let component: WomensTshirtComponent;
  let fixture: ComponentFixture<WomensTshirtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WomensTshirtComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WomensTshirtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
