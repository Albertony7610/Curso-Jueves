import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Galerias } from './galerias';

describe('Galerias', () => {
  let component: Galerias;
  let fixture: ComponentFixture<Galerias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Galerias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Galerias);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
