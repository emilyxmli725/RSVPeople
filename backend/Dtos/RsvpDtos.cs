using System.ComponentModel.DataAnnotations;
using RSVPeople.Api.Models;

namespace RSVPeople.Api.Dtos;

/*
    Ian Ma
    261210003
    All records in file
*/

public record CreateRsvpRequest(
    [Required] int EventId,
    int? AttendeeId,
    [Required, MaxLength(100)] string AttendeeName,
    [Required, MaxLength(100)] string ContactInfo,
    string? DietaryRestrictions
);

public record RsvpUpdateRequest(
    [MaxLength(100)] string? AttendeeName,
    [MaxLength(100)] string? ContactInfo,
    string? DietaryRestrictions
);

public record RsvpResponse(
    int RsvpId,
    int EventId,
    int? AttendeeId,
    string AttendeeName,
    string ContactInfo,
    string? DietaryRestrictions,
    DateTime RegisteredAt
);