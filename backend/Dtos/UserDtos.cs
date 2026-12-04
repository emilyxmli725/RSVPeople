using System.ComponentModel.DataAnnotations;

//Emily Li 261230570

namespace RSVPeople.Api.DTOs;

// Emily Li 261230570
// created all user dtos for getting, updating, and responding to users
public record UserResponse(
    int Id,
    string Email,
    string FirstName,
    string LastName,
    string Role,
    DateTime DateCreated
);

public record UpdateUserRequest(
    [EmailAddress] string? Email,
    string? FirstName,
    string? LastName,
    [MinLength(6)] string? Password
);