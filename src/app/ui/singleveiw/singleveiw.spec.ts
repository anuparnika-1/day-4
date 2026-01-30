import { ComponentFixture, TestBed } from '@angular/core/testing';

import {singleveiw } from './singleveiw';

describe('Singleveiw', () => {
  let component: singleveiw;
  let fixture: ComponentFixture<singleveiw>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [singleveiw]
    })
    .compileComponents();

    fixture = TestBed.createComponent(singleveiw);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
