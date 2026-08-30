package com.shopsphere.security;

import com.shopsphere.service.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final CustomUserDetailsService userDetailsService;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            CustomUserDetailsService userDetailsService) {

        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        final String authHeader =
                request.getHeader("Authorization");

        System.out.println(
                "REQUEST URI: " +
                request.getRequestURI()
        );

        System.out.println(
                "AUTHORIZATION HEADER PRESENT: " +
                (authHeader != null)
        );


        if (authHeader == null ||
                !authHeader.startsWith("Bearer ")) {

            System.out.println(
                    "NO VALID BEARER TOKEN FOUND"
            );

            filterChain.doFilter(
                    request,
                    response
            );

            return;
        }


        String token =
                authHeader.substring(7);


        String email =
                jwtService.extractEmail(token);


        System.out.println(
                "EXTRACTED EMAIL: " +
                email
        );


        if (email != null &&
                SecurityContextHolder
                        .getContext()
                        .getAuthentication() == null) {

            try {

                UserDetails userDetails =
                        userDetailsService
                                .loadUserByUsername(email);


                System.out.println(
                        "AUTHENTICATED USER: " +
                        userDetails.getUsername()
                );


                System.out.println(
                        "AUTHORITIES: " +
                        userDetails.getAuthorities()
                );


                boolean tokenValid =
                        jwtService.isTokenValid(
                                token,
                                userDetails.getUsername()
                        );


                System.out.println(
                        "TOKEN VALID: " +
                        tokenValid
                );


                if (tokenValid) {

                    UsernamePasswordAuthenticationToken authentication =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities()
                            );


                    authentication.setDetails(
                            new WebAuthenticationDetailsSource()
                                    .buildDetails(request)
                    );


                    SecurityContextHolder
                            .getContext()
                            .setAuthentication(
                                    authentication
                            );


                    System.out.println(
                            "SECURITY CONTEXT AUTHENTICATION SET SUCCESSFULLY"
                    );

                }

            } catch (Exception e) {

                System.out.println(
                        "JWT AUTHENTICATION ERROR: " +
                        e.getMessage()
                );

                e.printStackTrace();

            }

        }


        filterChain.doFilter(
                request,
                response
        );
    }
}