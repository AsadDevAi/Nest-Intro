import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class BooksService {
  private books = [
    { id: 1, title: 'Atomic Habits', pages: 320 },
    { id: 2, title: 'Deep Work', pages: 280 },
  ];

  getBooks() {
    return this.books;
  }

  getBook(id: number) {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    return book;
  }

  createBook(book: any) {
    this.books.push(book);
    return {
      message: 'Book created',
      book,
    };
  }
}
