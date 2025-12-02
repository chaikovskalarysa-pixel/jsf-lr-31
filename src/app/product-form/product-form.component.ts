import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService, Product } from '../product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {
  product: Product = { name: '', price: 0 };
  id: string | null = null;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.productService.getById(this.id).subscribe(data => {
        this.product = data;
      });
    }
  }

 save(): void {
  const productToSave = {
    ...this.product,
    price: Number(this.product.price) || 0
  };

  if (this.id) {
    this.productService.update(this.id, productToSave).subscribe(() => {
      this.router.navigate(['/products']);
    });
  } else {
    this.productService.create(productToSave).subscribe(() => {
      this.router.navigate(['/products']);
    });
  }
}
}
