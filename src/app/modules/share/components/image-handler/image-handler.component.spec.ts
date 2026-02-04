/* tslint:disable:no-unused-variable */
import {  ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { ImageHandlerComponent } from './image-handler.component';

describe('ImageHandlerComponent', () => {
  let component: ImageHandlerComponent;
  let fixture: ComponentFixture<ImageHandlerComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ImageHandlerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
