using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RSVPeople.Api.Data;
using RSVPeople.Api.DTOs;
using RSVPeople.Api.Models;

/*
    Ian Ma
    261210003
    All Api endpoints in file
*/

namespace RSVPeople.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodosController : ControllerBase
{
    private readonly AppDbContext _db;

    public TodosController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/todoItem
    [HttpGet]
    public async Task<ActionResult<List<TodoResponse>>> GetAllTodoItems()
    {
        var todos = await _db.TodoItems
            .Select(t => new TodoResponse(
                t.TodoId,
                t.EventId,
                t.TaskDescription,
                t.IsCompleted,
                t.DueDate,
                t.CreatedAt
            ))
            .ToListAsync();
        
        return Ok(todos);
    }

    // GET /api/events/{eventId}/todos
    [HttpGet("~/api/events/{eventId}/todos")]
    public async Task<ActionResult<List<TodoResponse>>> GetTodosByEventId(int eventId)
    {
        var curEvent = await _db.Events.FindAsync(eventId);

        if (curEvent is null)
        {
            return NotFound(new { message = "Event not found." });
        }
        
        var todos = await _db.TodoItems
            .Where(t => t.EventId == eventId)
            .Select(t => new TodoResponse(
                t.TodoId,
                t.EventId,
                t.TaskDescription,
                t.IsCompleted,
                t.DueDate,
                t.CreatedAt
            ))
            .ToListAsync();
        
        return Ok(todos);
    }

    // POST /api/events/{eventId}/todos
    [HttpPost("~/api/events/{eventId}/todos")]
    public async Task<ActionResult<TodoResponse>> CreateEventTodo(int eventId, CreateTodoRequest request)
    {
        var curEvent = await _db.Events.FindAsync(eventId);

        if (curEvent is null)
        {
            return NotFound(new { message = "Event not found." });
        }

        var newTodo = new TodoItem
        {
            EventId = eventId,
            TaskDescription = request.TaskDescription,
            IsCompleted = false,
            DueDate = request.DueDate,
            CreatedAt = DateTime.UtcNow
        };

        _db.TodoItems.Add(newTodo);
        await _db.SaveChangesAsync();

        var returnTodo = new TodoResponse(
            newTodo.TodoId,
            newTodo.EventId,
            newTodo.TaskDescription,
            newTodo.IsCompleted,
            newTodo.DueDate,
            newTodo.CreatedAt
        );

        return Ok(returnTodo);
    }

    // PUT /api/todos/{todoId}/toggleComplete
    [HttpPut("{todoId}/toggleComplete")]
    public async Task<ActionResult<bool>> ToggleTodoCompleted(int todoId)
    {
        var todo = await _db.TodoItems.FindAsync(todoId);

        if (todo is null)
        {
            return NotFound(new { message = "TodoItem not found."});
        }

        todo.IsCompleted = !todo.IsCompleted;
        await _db.SaveChangesAsync();

        return Ok(todo.IsCompleted);
    }

    // PUT /api/todos/{todoId}
    [HttpPut("{todoId}")]
    public async Task<ActionResult<TodoResponse>> UpdateTodo(int todoId, UpdateTodoRequest request)
    {
        var todo = await _db.TodoItems.FindAsync(todoId);

        if (todo is null)
        {
            return NotFound(new { message = "TodoItem not found."});
        }

        if (!string.IsNullOrWhiteSpace(request.TaskDescription))
        {
            todo.TaskDescription = request.TaskDescription.Trim();
        }
        if (request.IsCompleted.HasValue)
        {
            todo.IsCompleted = request.IsCompleted.Value;
        }
        if (request.DueDate.HasValue)
        {
            todo.DueDate = request.DueDate.Value;
        }

        await _db.SaveChangesAsync();

        var returnTodo = new TodoResponse(
            todo.TodoId,
            todo.EventId,
            todo.TaskDescription,
            todo.IsCompleted,
            todo.DueDate,
            todo.CreatedAt
        );

        return Ok(returnTodo);
    }


    // DELETE /api/todos/{id}
    [HttpDelete("{todoId}")]
    public async Task<ActionResult> DeleteTodo(int todoId)
    {
        var todo = await _db.TodoItems.FindAsync(todoId);

        if (todo is null)
        {
            return NotFound(new { message = "TodoItem not found."});
        }

        _db.TodoItems.Remove(todo);
        await _db.SaveChangesAsync();

        return NoContent();
    }
}