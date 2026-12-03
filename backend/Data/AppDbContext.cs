using Microsoft.EntityFrameworkCore;
using RSVPeople.Api.Models;
using System;
using System.Reflection.Emit;

// Emily Li 261230570
// created the AppDbContext class to define the database context and configure entity relationships and constraints 
// Database will automatically migrate and create tables based on the defined models when the application starts if it does not already exist
namespace RSVPeople.Api.Data;
public class AppDbContext : DbContext
{
   public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Event> Events => Set<Event>();
    public DbSet<RSVP> Rsvps => Set<RSVP>();
    public DbSet<TodoItem> TodoItems => Set<TodoItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
       modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<Event>()
            .HasIndex(e => e.EventCode)
            .IsUnique();
        modelBuilder.Entity<Event>()
            .HasOne(e => e.Organizer)
            .WithMany(u => u.Events)
            .HasForeignKey(e => e.OrganizerId)
            .OnDelete(DeleteBehavior.Cascade);
        modelBuilder.Entity<RSVP>()
            .HasOne(r => r.Event)
            .WithMany(e => e.Rsvps)
            .HasForeignKey(r => r.EventId)
            .OnDelete(DeleteBehavior.Cascade);
        modelBuilder.Entity<RSVP>()
            .HasOne(r => r.Attendee)
            .WithMany(u => u.Rsvps)
            .HasForeignKey(r => r.AttendeeId)
            .OnDelete(DeleteBehavior.SetNull);
        modelBuilder.Entity<TodoItem>()
            .HasOne(t => t.Event)
            .WithMany(e => e.TodoItems)
            .HasForeignKey(t => t.EventId)
            .OnDelete(DeleteBehavior.Cascade);
    }
        
}
