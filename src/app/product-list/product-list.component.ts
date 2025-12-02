import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService, Product } from '../product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAll().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (err) => {
        this.errorMessage = 'Не вдалося завантажити продукти :(';
        setTimeout(() => this.errorMessage = '', 4000);
      }
    });
  }

  delete(id: string): void {
    this.productService.delete(id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p._id !== id);
        this.successMessage = 'Товар успішно видалено!';
        setTimeout(() => this.successMessage = '', 3000); // зникає через 3 секунди
      },
      error: (err) => {
        this.errorMessage = 'Помилка при видаленні товару';
        setTimeout(() => this.errorMessage = '', 4000);
      }
    });
  }
}