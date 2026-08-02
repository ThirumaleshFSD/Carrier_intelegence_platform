package com.careeriq.controller;

import com.careeriq.entity.Role;
import com.careeriq.entity.Student;
import com.careeriq.entity.User;
import com.careeriq.payload.ApiResponse;
import com.careeriq.payload.JwtAuthResponse;
import com.careeriq.payload.LoginDto;
import com.careeriq.payload.RegisterDto;
import com.careeriq.repository.StudentRepository;
import com.careeriq.repository.UserRepository;
import com.careeriq.security.JwtTokenProvider;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final com.careeriq.repository.CompanyRepository companyRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthController(AuthenticationManager authenticationManager,
                          UserRepository userRepository,
                          StudentRepository studentRepository,
                          com.careeriq.repository.CompanyRepository companyRepository,
                          PasswordEncoder passwordEncoder,
                          JwtTokenProvider jwtTokenProvider) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.companyRepository = companyRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<JwtAuthResponse>> authenticateUser(@RequestBody LoginDto loginDto) {
        Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(
                loginDto.getEmail(), loginDto.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);

        // get token from tokenProvider
        String token = jwtTokenProvider.generateToken(authentication);
        
        User user = userRepository.findByEmail(loginDto.getEmail()).get();

        JwtAuthResponse jwtAuthResponse = new JwtAuthResponse();
        jwtAuthResponse.setAccessToken(token);
        jwtAuthResponse.setRole(user.getRole().name());

        return ResponseEntity.ok(ApiResponse.success("User logged in successfully", jwtAuthResponse));
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<String>> registerUser(@RequestBody RegisterDto registerDto) {

        // check if email exists in database
        if (userRepository.existsByEmail(registerDto.getEmail())) {
            return new ResponseEntity<>(ApiResponse.error("Email is already taken!"), HttpStatus.BAD_REQUEST);
        }

        // create user object
        User user = new User();
        user.setName(registerDto.getName());
        user.setEmail(registerDto.getEmail());
        user.setPassword(passwordEncoder.encode(registerDto.getPassword()));
        
        try {
            Role role = Role.valueOf(registerDto.getRole().toUpperCase());
            user.setRole(role);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(ApiResponse.error("Invalid role!"), HttpStatus.BAD_REQUEST);
        }
        
        user.setStatus("ACTIVE");

        User savedUser = userRepository.save(user);
        
        // If the registered user is a student, we can create an empty student profile
        if (user.getRole() == Role.STUDENT) {
            Student student = new Student();
            student.setUser(savedUser);
            studentRepository.save(student);
        } else if (user.getRole() == Role.RECRUITER) {
            com.careeriq.entity.Company company = new com.careeriq.entity.Company();
            company.setRecruiter(savedUser);
            company.setName("My Company"); // required field
            companyRepository.save(company);
        }

        return new ResponseEntity<>(ApiResponse.success("User registered successfully", null), HttpStatus.CREATED);
    }
}
