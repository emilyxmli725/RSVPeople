using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RSVPeople.Api.Data;
using RSVPeople.Api.DTOs;
using RSVPeople.Api.Models;

namespace RSVPeople.Api.Controllers;

[ApiController]
[Route("api")]
public class TodosController : ControllerBase
{
    private readonly AppDbContext _db;

    public TodosController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/events/{eventId}/todos
    [HttpGet("events/{eventId}/todos")]

    // POST /api/events/{eventId}/todos
    [HttpPost("events/{eventId}/todos")]


    // PATCH /api/todos/{id}/toggle
    [HttpPatch("todos/{id}/toggle")]

    // PUT /api/todos/{id}
    [HttpPut("todos/{id}")]

    // DELETE /api/todos/{id}
    [HttpDelete("todos/{id}")]
}