import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../services/category.service';
import { Category } from '../models/category.model';
import { FeatureFlagService } from '../services/feature-flag.service';

@Component({
  selector: 'app-tab2',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tab2Page {
  showCategories = true;
  categories: Category[] = [];
  newCategoryName = '';
  editCategoryId: string | null = null;
  editCategoryName = '';

  constructor(
    private categoryService: CategoryService,
    private featureFlagService: FeatureFlagService,
    private cdr: ChangeDetectorRef
  ) {
    this.featureFlagService.showCategories$.subscribe(flag => {
      this.showCategories = flag;
      this.cdr.markForCheck();
    });
  }

  async ngOnInit() {
    await this.loadCategories();
  }

  async loadCategories() {
    await this.categoryService.load();
    this.categories = this.categoryService.getAll();
    this.cdr.markForCheck();
  }

  async addCategory() {
    if (!this.newCategoryName.trim()) return;
    await this.categoryService.add(this.newCategoryName);
    this.newCategoryName = '';
    this.loadCategories();
  }

  async removeCategory(category: Category) {
    await this.categoryService.remove(category.id);
    this.loadCategories();
  }

  startEdit(cat: Category) {
    this.editCategoryId = cat.id;
    this.editCategoryName = cat.name;
  }

  cancelEdit() {
    this.editCategoryId = null;
    this.editCategoryName = '';
  }

  async saveEdit(cat: Category) {
    if (!this.editCategoryName.trim()) return;
    await this.categoryService.update(cat.id, this.editCategoryName);
    this.editCategoryId = null;
    this.editCategoryName = '';
    this.loadCategories();
  }

  trackById(_index: number, item: { id: string }): string {
    return item.id;
  }
}
