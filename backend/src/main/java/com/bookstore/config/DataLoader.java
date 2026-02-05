package com.bookstore.config;

import com.bookstore.model.Book;
import com.bookstore.model.User;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (bookRepository.count() == 0) {
            loadBooks();
        }
        if (userRepository.count() == 0) {
            loadTestUser();
        }
    }

    private void loadTestUser() {
        User testUser = User.builder()
                .email("test@bookstore.com")
                .password(passwordEncoder.encode("Test@123"))
                .name("Test User")
                .build();
        userRepository.save(testUser);
    }

    private void loadBooks() {
        Book[] books = {
                Book.builder()
                        .title("Clean Code")
                        .author("Robert C. Martin")
                        .price(new BigDecimal("29.99"))
                        .description("A Handbook of Agile Software Craftsmanship. Even bad code can function. But if code isn't clean, it can bring a development organization to its knees.")
                        .isbn("978-0132350884")
                        .coverImage("https://images-na.ssl-images-amazon.com/images/I/41xShlnTZTL._SX376_BO1,204,203,200_.jpg")
                        .build(),
                Book.builder()
                        .title("The Pragmatic Programmer")
                        .author("David Thomas, Andrew Hunt")
                        .price(new BigDecimal("49.99"))
                        .description("Your Journey to Mastery. The Pragmatic Programmer is one of those rare tech books you'll read, re-read, and read again over the years.")
                        .isbn("978-0135957059")
                        .coverImage("https://images-na.ssl-images-amazon.com/images/I/51W1sBPO7tL._SX380_BO1,204,203,200_.jpg")
                        .build(),
                Book.builder()
                        .title("Design Patterns")
                        .author("Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides")
                        .price(new BigDecimal("54.99"))
                        .description("Elements of Reusable Object-Oriented Software. Capturing a wealth of experience about the design of object-oriented software.")
                        .isbn("978-0201633610")
                        .coverImage("https://images-na.ssl-images-amazon.com/images/I/51szD9HC9pL._SX395_BO1,204,203,200_.jpg")
                        .build(),
                Book.builder()
                        .title("Refactoring")
                        .author("Martin Fowler")
                        .price(new BigDecimal("47.99"))
                        .description("Improving the Design of Existing Code. This book describes the process of refactoring and spends most of its time explaining how to do the various refactorings.")
                        .isbn("978-0134757599")
                        .coverImage("https://images-na.ssl-images-amazon.com/images/I/41LBzpPXCOL._SX379_BO1,204,203,200_.jpg")
                        .build(),
                Book.builder()
                        .title("Domain-Driven Design")
                        .author("Eric Evans")
                        .price(new BigDecimal("59.99"))
                        .description("Tackling Complexity in the Heart of Software. This book provides a systematic approach to domain-driven design.")
                        .isbn("978-0321125217")
                        .coverImage("https://images-na.ssl-images-amazon.com/images/I/51sZW87slRL._SX375_BO1,204,203,200_.jpg")
                        .build(),
                Book.builder()
                        .title("Test Driven Development")
                        .author("Kent Beck")
                        .price(new BigDecimal("39.99"))
                        .description("By Example. Quite simply, test-driven development is meant to eliminate fear in application development.")
                        .isbn("978-0321146533")
                        .coverImage("https://images-na.ssl-images-amazon.com/images/I/51kDbV%2BN65L._SX396_BO1,204,203,200_.jpg")
                        .build(),
                Book.builder()
                        .title("Working Effectively with Legacy Code")
                        .author("Michael Feathers")
                        .price(new BigDecimal("44.99"))
                        .description("Get more from your legacy systems: more performance, functionality, reliability, and manageability.")
                        .isbn("978-0131177055")
                        .coverImage("https://images-na.ssl-images-amazon.com/images/I/51EgCCLOWxL._SX376_BO1,204,203,200_.jpg")
                        .build(),
                Book.builder()
                        .title("The Clean Coder")
                        .author("Robert C. Martin")
                        .price(new BigDecimal("34.99"))
                        .description("A Code of Conduct for Professional Programmers. This book is packed with practical advice about everything from estimating and coding to refactoring and testing.")
                        .isbn("978-0137081073")
                        .coverImage("https://images-na.ssl-images-amazon.com/images/I/51BSQqef%2B6L._SX382_BO1,204,203,200_.jpg")
                        .build()
        };

        bookRepository.saveAll(Arrays.asList(books));
    }
}
