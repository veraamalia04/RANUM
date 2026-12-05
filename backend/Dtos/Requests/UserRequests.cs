using System.ComponentModel.DataAnnotations;
using Ranum.Api.Models;

namespace Ranum.Api.Dtos.Requests;

public record CreateUserRequest(
    [Required, MinLength(3), MaxLength(30)] string Username,
    [Required, MinLength(6)] string Password,
    Role Role,
    [Range(1, 12)] int? Kelas);

// Staff editing another account. The role never changes; an empty Password keeps the current one.
public record UpdateUserRequest(
    [Required, MinLength(3), MaxLength(30)] string Username,
    [MinLength(6)] string? Password,
    [Range(1, 12)] int? Kelas);
