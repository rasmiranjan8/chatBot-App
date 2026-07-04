package com.project.chatBotAppBackend.security;

import com.project.chatBotAppBackend.dto.userDto.LoginRequestDto;
import com.project.chatBotAppBackend.dto.userDto.LoginResponseDto;
import com.project.chatBotAppBackend.dto.userDto.SignupRequestDto;
import com.project.chatBotAppBackend.dto.userDto.UserResponseDto;
import com.project.chatBotAppBackend.entity.User;
import com.project.chatBotAppBackend.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserAuthService {

    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final AuthenticationManager authenticationManager;
    private final AuthUtil authUtil;

    @Transactional
    public UserResponseDto signup(SignupRequestDto signupRequestDto) {

        if (userRepository.existsByUsername(signupRequestDto.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }

        if (userRepository.existsByEmail(signupRequestDto.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        User user = userRepository.save(
                User.builder()
                        .username(signupRequestDto.getUsername())
                        .email(signupRequestDto.getEmail())
                        .password(passwordEncoder.encode(signupRequestDto.getPassword()))
                        .build()
        );

        return new UserResponseDto(
                user.getUsername(),
                user.getEmail()
        );
    }

    @Transactional
    public LoginResponseDto login(LoginRequestDto loginRequestDto) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                loginRequestDto.getUsername(),
                                loginRequestDto.getPassword()
                        )
                );

        User user = (User) authentication.getPrincipal();

        String accessToken = authUtil.generateAccessToken(user);

        return new LoginResponseDto(
                accessToken,
                user.getId(),
                user.getUsername()
        );
    }
}