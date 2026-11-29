
package com.detailingsharks.backend.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import jakarta.servlet.DispatcherType;
import org.springframework.http.HttpMethod;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
            .cors(Customizer.withDefaults())

            .csrf(csrf -> csrf.disable())

            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .httpBasic(Customizer.withDefaults())

            .authorizeHttpRequests(auth -> auth

                .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()

                // Allow CORS preflight requests
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // Public services
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/services",
                    "/api/services/**"
                ).permitAll()

                // Public gallery
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/gallery"
                ).permitAll()

                // Public image access
                .requestMatchers("/uploads/**").permitAll()

                // Customers can submit bookings
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/bookings"
                ).permitAll()

                // Admin booking APIs
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/bookings",
                    "/api/bookings/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                HttpMethod.PATCH,
                "/api/bookings/**"
                ).hasRole("ADMIN")

                .requestMatchers("/api/admin/**").hasRole("ADMIN")

                // Admin-only service management
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/services"
                ).hasRole("ADMIN")

            

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/services/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/services/**"
                ).hasRole("ADMIN")

                // Admin-only image upload
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/gallery/upload"
                ).hasRole("ADMIN")

                // Admin-only image deletion
                  .requestMatchers(
                      HttpMethod.DELETE,
                      "/api/gallery/**"
                  ).hasRole("ADMIN")

                 .requestMatchers(
                        HttpMethod.DELETE,
                       "/api/bookings/**"
                  ).hasRole("ADMIN")

                // Deny any other unconfigured requests
                .anyRequest().denyAll()
            );

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
            List.of("http://localhost:5173")
        );

        configuration.setAllowedMethods(
            List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")
        );

        configuration.setAllowedHeaders(
            List.of("Authorization", "Content-Type")
        );

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}
