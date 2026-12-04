using System.ComponentModel.DataAnnotations;

//Emily Li 261230570

namespace RSVPeople.Api.Dtos;

// Emily Li 261230570
// created all auth dtos for signup and login, including request and response models
public record SignupRequest(
    [Required, EmailAddress] string Email,
    [Required, MinLength(6)] string Password,
    [Required] string FirstName,
    [Required] string LastName,
    string Role = "attendee" // "org" or "attendee"
);

public record LoginRequest(
    [Required, EmailAddress] string Email,
    [Required] string Password
);

public record UserResponse(
    int Id,
    string Email,
    string FirstName,
    string LastName,
    string Role
);