package com.project.chatBotAppBackend.controller;

import com.project.chatBotAppBackend.dto.userDto.ApiResponseDto;
import com.project.chatBotAppBackend.dto.userDto.UpdateUserRequestDto;
import com.project.chatBotAppBackend.dto.userDto.UserResponseDto;
import com.project.chatBotAppBackend.entity.User;
import com.project.chatBotAppBackend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @PutMapping
    public ResponseEntity<UserResponseDto> updateUser(@RequestBody UpdateUserRequestDto requestDto,
                                                      @AuthenticationPrincipal User user){
        return ResponseEntity.ok(userService.updateUser(requestDto,user));
    }

    @DeleteMapping
    public ResponseEntity<ApiResponseDto> deleteUser(@AuthenticationPrincipal User user) {

        userService.deleteUser(user);

        ApiResponseDto response = new ApiResponseDto(
                "User deleted successfully.",
                HttpStatus.OK.value(),
                LocalDateTime.now()
        );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponseDto> getCurrentUser(
            @AuthenticationPrincipal User user) {

        return ResponseEntity.ok(userService.getUserDetails(user));
    }
}
