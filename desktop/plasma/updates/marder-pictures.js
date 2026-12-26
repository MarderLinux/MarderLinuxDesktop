// Desktops that still have the first standard picture get the new one, once for each user
var pictures = { "Marder-Night": "Marder-Firefly", "Marder-Paper": "Marder-Meadow" };
var all = desktops();
for (var i = 0; i < all.length; i++) {
    if (all[i].wallpaperPlugin !== "org.kde.image") continue;
    all[i].currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    var image = String(all[i].readConfig("Image", ""));
    for (var old in pictures) {
        if (image.indexOf("/usr/share/wallpapers/" + old) !== -1) {
            all[i].writeConfig("Image", "file:///usr/share/wallpapers/" + pictures[old] + "/");
            all[i].reloadConfig();
        }
    }
}
