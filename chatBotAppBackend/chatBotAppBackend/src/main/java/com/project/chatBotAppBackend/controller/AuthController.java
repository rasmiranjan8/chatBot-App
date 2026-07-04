package com.project.chatBotAppBackend.controller;

import com.project.chatBotAppBackend.dto.userDto.LoginResponseDto;
import com.project.chatBotAppBackend.dto.userDto.SignupRequestDto;
import com.project.chatBotAppBackend.dto.userDto.UserResponseDto;
import com.project.chatBotAppBackend.dto.userDto.LoginRequestDto;
import com.project.chatBotAppBackend.security.UserAuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserAuthService userAuthService;

    @PostMapping("/signup")
    public ResponseEntity<UserResponseDto> createNewUser(@Valid @RequestBody SignupRequestDto signupRequestDto){
        return ResponseEntity.status(HttpStatus.CREATED).body(userAuthService.signup(signupRequestDto));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> loginExistingUser(@RequestBody LoginRequestDto loginRequestDto){
        return ResponseEntity.ok(userAuthService.login(loginRequestDto));

    }
}
