import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterServicesComponent } from './services-form.component';

describe('ViewComponent', () => {
  let component: RegisterServicesComponent;
  let fixture: ComponentFixture<RegisterServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegisterServicesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
