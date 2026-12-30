import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';

import { FolderPage } from './folder.page';

describe('FolderPage', () => {
  let component: FolderPage;
  let fixture: ComponentFixture<FolderPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FolderPage],
      imports: [IonicModule.forRoot(), RouterModule.forRoot([])]
    }).compileComponents();

    fixture = TestBed.createComponent(FolderPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show an image once its file has been read', async () => {
    fixture.autoDetectChanges();
    const file = new File(['x'], 'photo.png', { type: 'image/png' });

    fixture.ngZone?.run(() => component['loadedImageFileSubject'].next(file));
    for (let tries = 0; tries < 40 && !component.currentImageUrl(); tries++) {
      await new Promise(resolve => setTimeout(resolve, 25));
    }
    await fixture.whenStable();

    expect(component.currentImageUrl()).toContain('data:image/png');
    expect(fixture.nativeElement.querySelector('ion-img')).not.toBeNull();
  });
});
