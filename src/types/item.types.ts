export interface Item {
  id: number;
  name: string;
  price: number;
}

export interface NewItemBody {
  name: string;
  price: number;
}

export class AppError extends Error {
  public statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}