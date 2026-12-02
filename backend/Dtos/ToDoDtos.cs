using System.ComponentModel.DataAnnotations;

namespace RSVPeople.Api.DTOs;

public record CreateTodoRequest(
    [Required, MaxLength(255)] string TaskDescription,
    DateTime? DueDate
);

public record UpdateTodoRequest(
    [MaxLength(255)] string? TaskDescription,
    bool? IsCompleted,
    DateTime? DueDate
);

public record TodoResponse(
    int TodoId,
    int EventId,
    string TaskDescription,
    bool IsCompleted,
    DateTime? DueDate,
    DateTime CreatedAt
);