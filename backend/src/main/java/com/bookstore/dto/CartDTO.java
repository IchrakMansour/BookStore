package com.bookstore.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CartDTO {
    @NotNull(message = "Items list is required")
    @Valid
    private List<CartItemDTO> items;

    @NotNull(message = "Total is required")
    @PositiveOrZero(message = "Total must be zero or positive")
    private BigDecimal total;

    @NotNull(message = "Item count is required")
    @PositiveOrZero(message = "Item count must be zero or positive")
    private Integer itemCount;
}
