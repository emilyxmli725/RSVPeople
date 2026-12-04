using System.ComponentModel.DataAnnotations;

//Emily Li 261230570

namespace RSVPeople.Api.DTOs;

// Emily Li 261230570
// created all todo dtos for creating, updating, and responding to todos 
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