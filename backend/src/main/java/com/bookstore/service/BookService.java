package com.bookstore.service;

import com.bookstore.dto.BookDTO;

import java.util.List;

public interface BookService {

    List<BookDTO> getAllBooks();

    BookDTO getBookById(Long id);

    List<BookDTO> searchByTitle(String title);

    List<BookDTO> searchByAuthor(String author);
}
