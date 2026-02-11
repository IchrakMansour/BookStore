package com.bookstore.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CartItemDTO {
    private Long id;

    @NotNull(message = "Book ID is required")
    private Long bookId;

    @NotBlank(message = "Book title is required")
    private String bookTitle;

    @NotBlank(message = "Book author is required")
    private String bookAuthor;

    @NotNull(message = "Book price is required")
    @Positive(message = "Book price must be positive")
    private BigDecimal bookPrice;

    private String bookCoverImage;

    @NotNull(message = "Quantity is required")
    @Min(value = 1, message = "Quantity must be at least 1")
    private Integer quantity;

    @NotNull(message = "Subtotal is required")
    @Positive(message = "Subtotal must be positive")
    private BigDecimal subtotal;
}
