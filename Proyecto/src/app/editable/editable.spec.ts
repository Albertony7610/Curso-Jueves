import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Editable } from './editable';

describe('Editable', () => {
  let component: Editable;
  let fixture: ComponentFixture<Editable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Editable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Editable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
