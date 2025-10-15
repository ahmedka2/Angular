export class Product {
  id: number;
  name: string;
  price: number;
  description: string;
  quentity: number;
  imageUrl: string;

  constructor(id: number = 0, name: string = '', price: number = 0, description: string = '', quentity: number = 0, imageUrl: string = '') {
    this.id = id;
    this.name = name;
    this.price = price;
    this.description = description;
    this.quentity = quentity;
    this.imageUrl = imageUrl;
  }
}
