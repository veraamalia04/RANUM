using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Ranum.Api.Auth;
using Ranum.Api.Data;
using Ranum.Api.Dtos.Requests;
using Ranum.Api.Dtos.Responses;
using Ranum.Api.Http;
using Ranum.Api.Models;

namespace Ranum.Api.Handlers;

public static class UsersHandler
{
    // Admin sees everyone, Guru only sees Siswa
    public static async Task<IResult> List(ClaimsPrincipal principal, AppDbContext db)
    {
        var query = db.Users.AsQueryable();
        if (!principal.IsAdmin())
            query = query.Where(u => u.Role == Role.Siswa);
        var users = await query.OrderBy(u => u.Username).ToListAsync();
        return Results.Ok(users.Select(UserResponse.From));
    }

    // Admin can create Guru or Siswa, Guru only Siswa; nobody creates an Admin through the API
    public static async Task<IResult> Create(CreateUserRequest req, ClaimsPrincipal principal, AppDbContext db, IPasswordHasher<AppUser> hasher)
    {
        var allowed = principal.IsAdmin() ? req.Role is Role.Guru or Role.Siswa : req.Role == Role.Siswa;
        if (!allowed)
            return Results.Forbid();
        if (req.Role == Role.Siswa && req.Kelas is null)
            return ApiResults.BadRequest("Kelas wajib diisi untuk siswa");
        if (await db.Users.AnyAsync(u => u.Username == req.Username))
            return ApiResults.Conflict("Username sudah dipakai");

        var user = new AppUser
        {
            Username = req.Username,
            Role = req.Role,
            Kelas = req.Role == Role.Siswa ? req.Kelas : null,
        };
        user.PasswordHash = hasher.HashPassword(user, req.Password);
        db.Users.Add(user);
        await db.SaveChangesAsync();
        return Results.Created($"/api/users/{user.Id}", UserResponse.From(user));
    }

    public static async Task<IResult> Update(int id, UpdateUserRequest req, ClaimsPrincipal principal, AppDbContext db, IPasswordHasher<AppUser> hasher)
    {
        var user = await db.Users.FindAsync(id);
        if (user is null)
            return Results.NotFound();
        if (!CanManage(user, principal))
            return Results.Forbid();
        if (user.Role == Role.Siswa && req.Kelas is null)
            return ApiResults.BadRequest("Kelas wajib diisi untuk siswa");
        if (await db.Users.AnyAsync(u => u.Username == req.Username && u.Id != id))
            return ApiResults.Conflict("Username sudah dipakai");

        user.Username = req.Username;
        if (user.Role == Role.Siswa)
            user.Kelas = req.Kelas;
        if (!string.IsNullOrEmpty(req.Password))
            user.PasswordHash = hasher.HashPassword(user, req.Password);
        await db.SaveChangesAsync();
        return Results.Ok(UserResponse.From(user));
    }

    // Everything the user owns goes with them (FK cascades); a guru's challenges take their submissions along
    public static async Task<IResult> Delete(int id, ClaimsPrincipal principal, AppDbContext db)
    {
        var user = await db.Users.FindAsync(id);
        if (user is null)
            return Results.NotFound();
        if (!CanManage(user, principal))
            return Results.Forbid();

        // ChallengeDraft has no FK to the student, so the cascade can't reach it
        await db.ChallengeDrafts.Where(d => d.StudentId == id).ExecuteDeleteAsync();
        db.Users.Remove(user);
        await db.SaveChangesAsync();
        return Results.NoContent();
    }

    // Same rule as Create: Admin manages Guru and Siswa, Guru only Siswa. Admins (and so yourself) are never managed here.
    private static bool CanManage(AppUser user, ClaimsPrincipal principal) =>
        principal.IsAdmin() ? user.Role != Role.Admin : user.Role == Role.Siswa;
}
