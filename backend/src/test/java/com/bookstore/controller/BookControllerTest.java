package com.bookstore.controller;

import com.bookstore.dto.BookDTO;
import com.bookstore.service.BookService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class BookControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private BookService bookService;

    @Test
    @DisplayName("Should return list of books")
    void getAllBooks_ReturnsBooks() throws Exception {
        List<BookDTO> books = Arrays.asList(
                BookDTO.builder()
                        .id(1L)
                        .title("Clean Code")
                        .author("Robert C. Martin")
                        .price(new BigDecimal("29.99"))
                        .build(),
                BookDTO.builder()
                        .id(2L)
                        .title("The Pragmatic Programmer")
                        .author("David Thomas")
                        .price(new BigDecimal("49.99"))
                        .build()
        );

        when(bookService.getAllBooks()).thenReturn(books);

        mockMvc.perform(get("/api/books"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].title").value("Clean Code"))
                .andExpect(jsonPath("$[1].title").value("The Pragmatic Programmer"));
    }

    @Test
    @DisplayName("Should return book by ID")
    void getBookById_ReturnsBook() throws Exception {
        BookDTO book = BookDTO.builder()
                .id(1L)
                .title("Clean Code")
                .author("Robert C. Martin")
                .price(new BigDecimal("29.99"))
                .build();

        when(bookService.getBookById(1L)).thenReturn(book);

        mockMvc.perform(get("/api/books/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Clean Code"))
                .andExpect(jsonPath("$.author").value("Robert C. Martin"));
    }

    @Test
    @DisplayName("Should search books by title")
    void searchBooks_ByTitle() throws Exception {
        List<BookDTO> books = List.of(
                BookDTO.builder()
                        .id(1L)
                        .title("Clean Code")
                        .author("Robert C. Martin")
                        .price(new BigDecimal("29.99"))
                        .build()
        );

        when(bookService.searchByTitle("Clean")).thenReturn(books);

        mockMvc.perform(get("/api/books/search").param("title", "Clean"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].title").value("Clean Code"));
    }
}
