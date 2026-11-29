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

    // GET /api/rsvps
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
            r.RegisteredAt,
            r.Event,
            r.Attendee
        ))
        .ToListAsync();

        return Ok(Rsvps);
    }

    // GET /api/rsvps/my-events/{attendeeID}
    [HttpGet("attendeeId")]
    public async Task<ActionResult<List<EventResponse>>> GetEventsByAttendeeId(int? attendeeId)
    {
        if (!attendeeId.HasValue)
        {
            return NotFound(new { message = "User not found."});
        }

        var attendeeRsvps = await _db.Rsvps
            .Where(r => r.AttendeeId == attendeeId)
            .Select(r => new RsvpResponse(
                r.RsvpId,
                r.EventId,
                r.AttendeeId,
                r.AttendeeName,
                r.ContactInfo,
                r.DietaryRestrictions,
                r.RegisteredAt,
                r.Event,
                r.Attendee
            ))
            .ToListAsync();

        if (attendeeRsvps is null)
        {
            return NotFound(new { message = "RSVPs not found."});
        }

        var attendeeEvents = attendeeRsvps
            .Select(e => e.Event)
            .DistinctBy(e => e.EventId)
            .Select(e => new EventResponse(
                e.EventId,
                e.OrganizerId,
                e.EventCode,
                e.EventName,
                e.EventDesc,
                e.EventLocation,
                e.EventDate,
                e.EventCreateTime,
                e.Organizer,
                e.Rsvps
            ))
            .ToList();

        if (attendeeEvents is null)
        {
            return NotFound(new { message = "Events not found."});
        }

        return Ok(attendeeEvents);
    }

    // GET /api/events/{eventId}/rsvps
    [HttpGet("eventId")]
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
                r.RegisteredAt,
                r.Event,
                r.Attendee
            ))
            .ToList();

        return Ok(rsvps);
    }

    // POST /api/rsvps
    [HttpPost("createRsvp")]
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
            return NotFound(new { messagge = "Attendee Name not found." });
        }

        var contact = request.ContactInfo.Trim();

        if (string.IsNullOrEmpty(contact))
        {
            return NotFound(new { messagge = "Contact Info not found." });
        }

        var newRsvp = new RSVP{
            EventId = curEvent,
            AttendeeId = request.AttendeeId,
            AttendeeName = name,
            ContactInfo = contact,
            DietaryRestrictions = request.DietaryRestrictions,
            RegisteredAt = DateTime.UtcNow,
            Event = eventCheck,
            Attendee = request.Attendee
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
            newRsvp.RegisteredAt,
            newRsvp.Event,
            newRsvp.Attendee
        );

        return Ok(returnRsvp);
    }

    // PUT /api/rsvps/{id}
    [HttpPut("rsvpId")]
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
            rsvp.RegisteredAt,
            rsvp.Event,
            rsvp.Attendee
        );

        return Ok(returnRsvp);
    }

    // DELETE /api/rsvps/{id}
    [HttpDelete("rsvpId")]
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
}