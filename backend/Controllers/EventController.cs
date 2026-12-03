using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RSVPeople.Api.Models;
using RSVPeople.Api.Dtos;
using RSVPeople.Api.Data;
using System.Security.Cryptography;
using System.Diagnostics;

/*
    Ian Ma
    261210003
    All Api endpoints in file
*/

namespace RSVPeople.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EventController : ControllerBase
{
    private readonly AppDbContext _db;

    public EventController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/event
    [HttpGet]
    public async Task<ActionResult<List<EventResponse>>> GetAllEvents()
    {
        var events = await _db.Events
            .Select(e => new EventResponse(
                e.EventId,
                e.OrganizerId,
                e.IsPublic,
                e.EventCode,
                e.EventName,
                e.EventDesc,
                e.EventLocation,
                e.EventDate,
                e.EventCreateTime
            ))
            .ToListAsync();

        return Ok(events);
    }

    // GET /api/event/organizer/{organizerId}
    [HttpGet("organizer/{organizerId}")]
    public async Task<ActionResult<List<EventResponse>>> GetEventsByOrganizerId(int organizerId)
    {
        var user = await _db.Users.FindAsync(organizerId);

        if (user is null)
        {
            return NotFound(new { message = "User not found." });
        }
        
        else if (user.Role != "organizer")
        {
            return Unauthorized(new { message = "User does not have organizer permissions." });
        }

        var events = await _db.Events
            .Where(e => e.OrganizerId == organizerId)
            .Select(e => new EventResponse(
                e.EventId,
                e.OrganizerId,
                e.IsPublic,
                e.EventCode,
                e.EventName,
                e.EventDesc,
                e.EventLocation,
                e.EventDate,
                e.EventCreateTime
            ))
            .ToListAsync();

        return Ok(events);
    }

    // GET /api/event/{eventId}
    [HttpGet("{eventId}")]
    public async Task<ActionResult<EventResponse>> GetEventById(int eventId)
    {
        var curEvent = await _db.Events.FindAsync(eventId);

        if (curEvent is null)
        {
            return NotFound(new { message = "Event not found." });
        }

        var newEvent = new EventResponse(
            curEvent.EventId,
            curEvent.OrganizerId,
            curEvent.IsPublic,
            curEvent.EventCode,
            curEvent.EventName,
            curEvent.EventDesc,
            curEvent.EventLocation,
            curEvent.EventDate,
            curEvent.EventCreateTime
            );

        return Ok(newEvent);
    }

    // GET /api/event/code/{eventCode}
    [HttpGet("code/{eventCode}")]
    public async Task<ActionResult<EventResponse>> GetEventByCode(string eventCode)
    {
        var code = eventCode.Trim().ToUpper();
        var curEvent = await _db.Events
            .Where(e => e.EventCode == code)
            .Select(e => new EventResponse(
                e.EventId,
                e.OrganizerId,
                e.IsPublic,
            e.EventCode,
            e.EventName,
            e.EventDesc,
            e.EventLocation,
            e.EventDate,
            e.EventCreateTime
            ))
            .FirstOrDefaultAsync();
        
        if (curEvent is null)
        {
            return NotFound(new { message = "Event not found." });
        }

        return Ok(curEvent);
    }

    // POST /api/event
    [HttpPost]
    public async Task<ActionResult<EventResponse>> CreateEvent(CreateEventRequest request)
    {
        var organizerId = request.OrganizerId;

        var idCheck = await _db.Users.FindAsync(organizerId);
        
        if (idCheck is null)
        {
            return NotFound(new { message = "Event creator not found." });
        }
        else if (idCheck.Role != "organizer")
        {
            return Unauthorized(new { message = "User does not have organizer permissions." });
        }
        else if (idCheck.Id != organizerId)
        {
            return Conflict(new { message = "User id does not match." });
        }

        const string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
        string code;

        do
        {
            code = string.Empty;

            for (int i = 0; i < 10; i++)
            {
                code += chars[RandomNumberGenerator.GetInt32(chars.Length)];
            }
        }
        while (await _db.Events.AnyAsync(e => e.EventCode == code));

        var newEvent = new Event
        {
            OrganizerId = organizerId,
            EventCode = code.Trim(),
            IsPublic = request.IsPublic,
            EventName = request.EventName.Trim(),
            EventDesc = request.EventDesc?.Trim(),
            EventLocation = request.EventLocation.Trim(),
            EventDate = request.EventDate,
            EventCreateTime = DateTime.UtcNow
        };

        _db.Events.Add(newEvent);
        await _db.SaveChangesAsync();

        var returnEvent = new EventResponse(
            newEvent.EventId,
            newEvent.OrganizerId,
            newEvent.IsPublic,
            newEvent.EventCode,
            newEvent.EventName,
            newEvent.EventDesc,
            newEvent.EventLocation,
            newEvent.EventDate,
            newEvent.EventCreateTime
        );

        return Ok(returnEvent);
    }

    // PUT /api/event/{eventId}
    [HttpPut("{eventId}")]
    public async Task<ActionResult<EventResponse>> UpdateEvent(int eventId, UpdateEventRequest request)
    {
        var curEvent = await _db.Events.FindAsync(eventId);

        if (curEvent is null)
        {
            return NotFound(new { message = "Event not found." });
        }

        if (!string.IsNullOrWhiteSpace(request.EventName))
        {
            curEvent.EventName = request.EventName.Trim();
        }

        if (!string.IsNullOrWhiteSpace(request.EventDesc))
        {
            curEvent.EventDesc = request.EventDesc.Trim();
        }

        if (!string.IsNullOrWhiteSpace(request.EventLocation))
        {
            curEvent.EventLocation = request.EventLocation.Trim();
        }

        if (request.EventDate.HasValue)
        {
            curEvent.EventDate = request.EventDate.Value;
        }

        curEvent.IsPublic = request.IsPublic;

        await _db.SaveChangesAsync();

        var returnEvent = new EventResponse(
            curEvent.EventId,
            curEvent.OrganizerId,
            curEvent.IsPublic,
            curEvent.EventCode,
            curEvent.EventName,
            curEvent.EventDesc,
            curEvent.EventLocation,
            curEvent.EventDate,
            curEvent.EventCreateTime
        );

        return Ok(returnEvent);
    }

    // DELETE /api/event/{eventId}
    [HttpDelete("{eventId}")]
    public async Task<ActionResult> DeleteEvent(int eventId)
    {
        var curEvent = await _db.Events.FindAsync(eventId);

        if (curEvent is null)
        {
            return NotFound(new { message = "Event not found." });
        }

        _db.Events.Remove(curEvent);
        await _db.SaveChangesAsync();

        return NoContent();
    }

    // GET /api/event/public
    [HttpGet("public")]
    public async Task<ActionResult<List<EventResponse>>> GetPublicEvents()
    {
        var publicEvents = await _db.Events
            .Where(e => e.IsPublic == true)
            .Select(e => new EventResponse(
                e.EventId,
                e.OrganizerId,
                e.IsPublic,
                e.EventCode,
                e.EventName,
                e.EventDesc,
                e.EventLocation,
                e.EventDate,
                e.EventCreateTime
            ))
            .ToListAsync();

        if (publicEvents is null)
        {
            return NotFound(new { message = "Public Events not found." });
        }
        
        return Ok(publicEvents);
    }
}