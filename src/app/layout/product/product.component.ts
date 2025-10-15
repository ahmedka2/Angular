import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Product } from '../../model/product';
@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit{
  title : string = '';
  listProducts : Product [] = [];
  searchTerm : string = '';
  constructor(){

  }
ngOnInit(){
   this.title = "This is Product Page"
   this.listProducts = [
  { 
    id: 1, 
    name: "Laptop", 
    price: 1200, 
    description: "High performance laptop with Intel Core i7 processor", 
    quentity: 3,
    imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
  },
  { 
    id: 2, 
    name: "Phone", 
    price: 800, 
    description: "Latest smartphone with great camera and 5G connectivity", 
    quentity: 5,
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
  },
  { 
    id: 3, 
    name: "Tablet", 
    price: 600, 
    description: "Lightweight tablet for daily use with 10-inch display", 
    quentity: 4,
    imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
  },
  { 
    id: 4, 
    name: "Headphones", 
    price: 150, 
    description: "Noise-cancelling wireless headphones with premium sound", 
    quentity: 7,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
  },
  { 
    id: 5, 
    name: "Smart Watch", 
    price: 300, 
    description: "Fitness tracking smartwatch with heart rate monitor", 
    quentity: 6,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
  },
  { 
    id: 6, 
    name: "Gaming Mouse", 
    price: 80, 
    description: "High-precision gaming mouse with RGB lighting", 
    quentity: 10,
    imageUrl: "https://images.unsplash.com/photo-1527814050087-3793815479db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
  }
];

}
buy(p:Product){
  if(p.quentity>0){
    p.quentity--;
    alert(p.name + " has been bought.");
  }
  else{
    alert("out of stock")
  }
}

// Filter products based on search term
get filteredProducts(): Product[] {
  if (!this.searchTerm.trim()) {
    return this.listProducts;
  }
  
  return this.listProducts.filter(product => 
    product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(this.searchTerm.toLowerCase())
  );
}

}
