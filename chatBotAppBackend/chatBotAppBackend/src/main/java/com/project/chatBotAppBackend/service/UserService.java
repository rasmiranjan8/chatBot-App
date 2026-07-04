package com.project.chatBotAppBackend.service;

import com.project.chatBotAppBackend.dto.userDto.UpdateUserRequestDto;
import com.project.chatBotAppBackend.dto.userDto.UserResponseDto;
import com.project.chatBotAppBackend.entity.User;
import com.project.chatBotAppBackend.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Objects;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository  userRepository;

    @Transactional
    public UserResponseDto updateUser(UpdateUserRequestDto requestDto,User user) {

        if (requestDto.getUsername() != null
                && userRepository.existsByUsername(requestDto.getUsername())
                && !Objects.equals(user.getUsername(), requestDto.getUsername())) {

            throw new IllegalArgumentException("Username already exists!");
        }

        if (requestDto.getEmail() != null
                && userRepository.existsByEmail(requestDto.getEmail())
                && !Objects.equals(user.getEmail(), requestDto.getEmail())) {

            throw new IllegalArgumentException("Email already exists!");
        }

        if (requestDto.getUsername() != null) {
            user.setUsername(requestDto.getUsername());
        }

        if (requestDto.getEmail() != null) {
            user.setEmail(requestDto.getEmail());
        }

        User updatedUser = userRepository.save(user);

        return new UserResponseDto(

                updatedUser.getUsername(),
                updatedUser.getEmail()
        );
    }

    @Transactional
    public void deleteUser(User user) {

        userRepository.delete(user);
    }

    @Transactional
    public UserResponseDto getUserDetails(User user) {
//        User user=userRepository.findById(id).orElseThrow(()->new RuntimeException("User not found !"));

        return new UserResponseDto(user.getUsername(),user.getEmail());

    }
}
