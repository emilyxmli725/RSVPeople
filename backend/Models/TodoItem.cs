using System.ComponentModel.DataAnnotations;

//Emily Li 261230570
// created the TodoItem model to define the structure of the User entity, including its properties and relationships

namespace RSVPeople.Api.Models;

// Emily Li 261230570
// created the TodoItem model to define the structure of the TodoItem entity, including its properties and relationships
public class TodoItem
{
    [Key]
    public int TodoId { get; set; }

    [Required]
    public int EventId { get; set; }

    [Required, MaxLength(255)]
    public string TaskDescription { get; set; } = string.Empty;

    public bool IsCompleted { get; set; } = false;

    public DateTime? DueDate { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public Event Event { get; set; } = null!;
}