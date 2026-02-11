package com.bookstore.service;

import com.bookstore.dto.BookDTO;
import com.bookstore.exception.ResourceNotFoundException;
import com.bookstore.model.Book;
import com.bookstore.repository.BookRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BookServiceTest {

    @Mock
    private BookRepository bookRepository;

    @InjectMocks
    private BookServiceImpl bookService;

    private Book book1;
    private Book book2;

    @BeforeEach
    void setUp() {
        book1 = Book.builder()
                .id(1L)
                .title("Clean Code")
                .author("Robert C. Martin")
                .price(new BigDecimal("29.99"))
                .description("A Handbook of Agile Software Craftsmanship")
                .isbn("978-0132350884")
                .build();

        book2 = Book.builder()
                .id(2L)
                .title("The Pragmatic Programmer")
                .author("David Thomas")
                .price(new BigDecimal("49.99"))
                .description("Your Journey to Mastery")
                .isbn("978-0135957059")
                .build();
    }

    @Test
    @DisplayName("Should return all books")
    void getAllBooks_ReturnsListOfBooks() {
        when(bookRepository.findAll()).thenReturn(Arrays.asList(book1, book2));

        List<BookDTO> result = bookService.getAllBooks();

        assertThat(result).hasSize(2);
        assertThat(result.get(0).getTitle()).isEqualTo("Clean Code");
        assertThat(result.get(1).getTitle()).isEqualTo("The Pragmatic Programmer");
    }

    @Test
    @DisplayName("Should return empty list when no books exist")
    void getAllBooks_ReturnsEmptyList() {
        when(bookRepository.findAll()).thenReturn(List.of());

        List<BookDTO> result = bookService.getAllBooks();

        assertThat(result).isEmpty();
    }

    @Test
    @DisplayName("Should return book by ID")
    void getBookById_ReturnsBook() {
        when(bookRepository.findById(1L)).thenReturn(Optional.of(book1));

        BookDTO result = bookService.getBookById(1L);

        assertThat(result.getId()).isEqualTo(1L);
        assertThat(result.getTitle()).isEqualTo("Clean Code");
        assertThat(result.getAuthor()).isEqualTo("Robert C. Martin");
    }

    @Test
    @DisplayName("Should throw exception when book not found")
    void getBookById_ThrowsException_WhenNotFound() {
        when(bookRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> bookService.getBookById(99L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessage("Book not found with id: 99");
    }

    @Test
    @DisplayName("Should search books by title")
    void searchByTitle_ReturnsMatchingBooks() {
        when(bookRepository.findByTitleContainingIgnoreCase("Clean"))
                .thenReturn(List.of(book1));

        List<BookDTO> result = bookService.searchByTitle("Clean");

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getTitle()).isEqualTo("Clean Code");
    }
}
