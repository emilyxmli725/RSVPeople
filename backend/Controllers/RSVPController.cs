using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RSVPeople.Api.Models;
using RSVPeople.Api.DTOs;
using RSVPeople.Api.Data;
using RSVPeople.Api.Dtos;
using System.Diagnostics;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;

namespace RSVPeople.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RSVPController : ControllerBase
{
    private readonly AppDbContext _db;

    public RSVPController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/rsvp
    [HttpGet]
    public async Task<ActionResult<List<RsvpResponse>>> GetAllRsvps()
    {
        var Rsvps = await _db.Rsvps
        .Select(r => new RsvpResponse(
            r.RsvpId,
            r.EventId,
            r.AttendeeId,
            r.AttendeeName,
            r.ContactInfo,
            r.DietaryRestrictions,
            r.RegisteredAt
        ))
        .ToListAsync();

        return Ok(Rsvps);
    }

    // GET /api/rsvp/my-events/{attendeeID}
    [HttpGet("my-events/{attendeeId}")]
    public async Task<ActionResult<List<EventResponse>>> GetEventsByAttendeeId(int attendeeId)
    {
        var attendee = await _db.Users.FindAsync(attendeeId);

        if (attendee is null)
        {
            return NotFound(new { message = "User not found."});
        }

        var eventIds = await _db.Rsvps
            .Where(r => r.AttendeeId == attendeeId)
            .Select(r => r.EventId)
            .Distinct()
            .ToListAsync();

        var attendeeEvents = await _db.Events
            .Where(e => eventIds.Contains(e.EventId))
            .Select(e => new EventResponse(
                e.EventId,
                e.OrganizerId,
                e.EventCode,
                e.EventName,
                e.EventDesc,
                e.EventLocation,
                e.EventDate,
                e.EventCreateTime
            ))
            .ToListAsync();

        return Ok(attendeeEvents);
    }

    // GET /api/rsvp/event/{eventId}
    [HttpGet("event/{eventId}")]
    public async Task<ActionResult<List<RsvpResponse>>> GetRsvpsByEventId(int eventId)
    {
        var curEvent = await _db.Events
            .Include(e => e.Rsvps)
            .FirstOrDefaultAsync(e => e.EventId == eventId);

        if (curEvent is null)
        {
            return NotFound(new { message = "Event not found." });
        }

        var rsvps = curEvent.Rsvps
            .Select(r => new RsvpResponse(
                r.RsvpId,
                r.EventId,
                r.AttendeeId,
                r.AttendeeName,
                r.ContactInfo,
                r.DietaryRestrictions,
                r.RegisteredAt
            ))
            .ToList();

        return Ok(rsvps);
    }

    // POST /api/rsvp
    [HttpPost]
    public async Task<ActionResult<RsvpResponse>> CreateRsvp(CreateRsvpRequest request)
    {
        var curEvent = request.EventId;

        var eventCheck = await _db.Events.FindAsync(curEvent);

        if (eventCheck is null)
        {
            return NotFound(new { message = "Event not found." });
        }

        var name = request.AttendeeName.Trim();

        if (string.IsNullOrEmpty(name))
        {
            return NotFound(new { message = "Attendee Name not found." });
        }

        var contact = request.ContactInfo.Trim();

        if (string.IsNullOrEmpty(contact))
        {
            return NotFound(new { message = "Contact Info not found." });
        }

        if (request.AttendeeId is int aid)
{
            if (!await _db.Users.AnyAsync(u => u.Id == aid))
                return BadRequest(new { message = "Attendee account not found." });

            if (await _db.Rsvps.AnyAsync(r => r.EventId == request.EventId && r.AttendeeId == aid))
                return Conflict(new { message = "You've already RSVP'd to this event." });
        }

        var newRsvp = new RSVP{
            EventId = curEvent,
            AttendeeId = request.AttendeeId,
            AttendeeName = name,
            ContactInfo = contact,
            DietaryRestrictions = string.IsNullOrWhiteSpace(request.DietaryRestrictions) ? null : request.DietaryRestrictions.Trim(),
            RegisteredAt = DateTime.UtcNow
        };

        _db.Rsvps.Add(newRsvp);
        await _db.SaveChangesAsync();

        var returnRsvp = new RsvpResponse(
            newRsvp.RsvpId,
            newRsvp.EventId,
            newRsvp.AttendeeId,
            newRsvp.AttendeeName,
            newRsvp.ContactInfo,
            newRsvp.DietaryRestrictions,
            newRsvp.RegisteredAt
        );

        return Ok(returnRsvp);
    }

    // PUT /api/rsvp/{id}
    [HttpPut("{rsvpId}")]
    public async Task<ActionResult<RsvpResponse>> UpdateRsvp(int rsvpId, RsvpUpdateRequest request)
    {
        var rsvp = await _db.Rsvps.FindAsync(rsvpId);

        if (rsvp is null)
        {
            return NotFound(new { message = "RSVP not found." });
        }

        if (!string.IsNullOrWhiteSpace(request.AttendeeName))
        {
            rsvp.AttendeeName = request.AttendeeName.Trim();
        }

        if (!string.IsNullOrWhiteSpace(request.ContactInfo))
        {
            rsvp.ContactInfo = request.ContactInfo.Trim();
        }

        if (!string.IsNullOrWhiteSpace(request.DietaryRestrictions))
        {
            rsvp.DietaryRestrictions = request.DietaryRestrictions.Trim();
        }

        await _db.SaveChangesAsync();

        var returnRsvp = new RsvpResponse(
            rsvp.RsvpId,
            rsvp.EventId,
            rsvp.AttendeeId,
            rsvp.AttendeeName,
            rsvp.ContactInfo,
            rsvp.DietaryRestrictions,
            rsvp.RegisteredAt
        );

        return Ok(returnRsvp);
    }

    // DELETE /api/rsvp/{id}
    [HttpDelete("{rsvpId}")]
    public async Task<ActionResult> DeleteRsvp(int rsvpId)
    {
        var rsvp = await _db.Rsvps.FindAsync(rsvpId);

        if (rsvp is null)
        {
            return NotFound(new { message = "RSVP not found." });
        }

        _db.Rsvps.Remove(rsvp);
        await _db.SaveChangesAsync();

        return NoContent();
    }

    // GET /api/rsvp/mine/{attendeeId}
    [HttpGet("mine/{attendeeId}")]
    public async Task<ActionResult<List<MyRsvpResponse>>> GetMyRsvps(int attendeeId)
    {
        var list = await _db.Rsvps
            .Where(r => r.AttendeeId == attendeeId)
            .OrderBy(r => r.Event.EventDate)
            .Select(r => new MyRsvpResponse(
                r.RsvpId,
                r.EventId,
                r.Event.EventName,
                r.Event.EventLocation,
                r.Event.EventDate,
                r.AttendeeName,
                r.ContactInfo,
                r.DietaryRestrictions))
            .ToListAsync();

        return Ok(list);
    }
}