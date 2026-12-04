using System.ComponentModel.DataAnnotations;
using RSVPeople.Api.Models;

/*
    Ian Ma
    261210003
    All records in file
*/

namespace RSVPeople.Api.Dtos;

public record CreateEventRequest(
    [Required] int OrganizerId,
    [Required, MaxLength(150)] string EventName,
    [Required] bool IsPublic,
    string? EventDesc,
    [Required, MaxLength(200)] string EventLocation,
    [Required] DateTime EventDate
);

public record UpdateEventRequest(
    [MaxLength(150)] string? EventName,
    string? EventDesc,
    [Required] bool IsPublic,
    [MaxLength(200)] string? EventLocation,
    DateTime? EventDate
);

public record EventResponse(
    int EventId,
    int OrganizerId,
    bool IsPublic,
    string EventCode,
    string EventName,
    string? EventDesc,
    string EventLocation,
    DateTime EventDate,
    DateTime EventCreateTime
);
