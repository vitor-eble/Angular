import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BsaFormComponent } from './bsa-form.component';

describe('BsaFormComponent', () => {
  let component: BsaFormComponent;
  let fixture: ComponentFixture<BsaFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BsaFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BsaFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
