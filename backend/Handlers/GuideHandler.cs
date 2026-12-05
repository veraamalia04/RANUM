namespace Ranum.Api.Handlers;

// Screenshots (.jpg) and step-by-step recordings (.gif) for the in-app guide (#/panduan), from Data/GuidancePhotos. Not static files: the guide is for signed-in users only.
public static class GuideHandler
{
    public static IResult Photo(string name, IWebHostEnvironment env)
    {
        // GetFileName strips any "../", so only files directly in the folder can be served
        var path = Path.Combine(env.ContentRootPath, "Data", "GuidancePhotos", Path.GetFileName(name));
        var type = Path.GetExtension(path) switch { ".jpg" => "image/jpeg", ".gif" => "image/gif", _ => null };
        return type != null && File.Exists(path) ? Results.File(path, type) : Results.NotFound();
    }
}
